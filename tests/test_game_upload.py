import base64,io,json,sys,unittest,zipfile
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
from upload_server import archive_submission,InvalidSubmission

class GameUploadTests(unittest.TestCase):
 def data(self):
  return dict(chosen='Rumuz',game=['01'],reflection='',consentAcknowledged=True,considerThesisReproduction=False,files=[])
 def manifest(self,data):
  with zipfile.ZipFile(io.BytesIO(archive_submission(data,'test'))) as z:
   return json.loads(z.read('submission.json')),z.namelist()
 def test_file_only_video(self):
  d=self.data();d['files']=[dict(name='video.mp4',data=base64.b64encode(b'local test fixture').decode())]
  m,files=self.manifest(d)
  self.assertEqual(m['games'],['01']);self.assertEqual(m['reflection'],'');self.assertIn('attachments/01.mp4',files)
 def test_multiple_piece_text_is_retained(self):
  d=self.data();d['reflection']='Koleksiyon parçası 01\nSessiz bir köşe\nKoleksiyon parçası 02\nGüneş ışığı'
  m,_=self.manifest(d);self.assertEqual(m['reflection'],d['reflection'])
 def test_manifest_uses_readable_utf8(self):
  d=self.data();d['chosen']='Hiloş';d['reflection']='Parçası — köşe\nGüneş ışığı'
  with zipfile.ZipFile(io.BytesIO(archive_submission(d,'test'))) as z:
   raw=z.read('submission.json')
  self.assertIn('"chosen_name": "Hiloş"'.encode('utf-8'),raw)
  self.assertIn('"reflection": "Parçası — köşe'.encode('utf-8'),raw)
  self.assertEqual(json.loads(raw)['reflection'],d['reflection'])
 def test_missing_consent_empty_content_and_oversized_text(self):
  for changes in [dict(consentAcknowledged=False,reflection='Anı'),dict(),dict(reflection='x'*10001)]:
   d=self.data();d.update(changes)
   with self.assertRaises(InvalidSubmission):self.manifest(d)
 def test_other_games_and_who_am_i_still_supported(self):
  d=self.data();d.update(game=['02','08'],reflection='Another game')
  m,_=self.manifest(d);self.assertEqual(m['games'],['02','08'])
  d=self.data();d['game']='';d['whoAmI']={'description':'Biraz benden'}
  with zipfile.ZipFile(io.BytesIO(archive_submission(d,'test',who_am_i=True))) as z:
   self.assertEqual(json.loads(z.read('submission.json'))['who_am_i']['description'],'Biraz benden')
 def test_contribution_without_game(self):
  d=self.data();d.update(game=[],unlinked=True,reflection='Kısa bir anı')
  m,_=self.manifest(d)
  self.assertEqual(m['games'],[])
  self.assertTrue(m['unlinked'])
  self.assertEqual(m['reflection'],'Kısa bir anı')
 def test_game_and_unlinked_cannot_be_selected_together(self):
  d=self.data();d.update(unlinked=True,reflection='Kısa bir anı')
  with self.assertRaises(InvalidSubmission):self.manifest(d)
 def test_game_selection_still_required_without_unlinked_choice(self):
  d=self.data();d.update(game=[],reflection='Kısa bir anı')
  with self.assertRaises(InvalidSubmission):self.manifest(d)
 def test_optional_contact_email_is_saved_only_when_provided(self):
  d=self.data();d['reflection']='Kısa bir anı'
  m,_=self.manifest(d)
  self.assertNotIn('contact_email',m)
  d['contactEmail']=' kisi+bir@example.org '
  m,_=self.manifest(d)
  self.assertEqual(m['contact_email'],'kisi+bir@example.org')
 def test_invalid_contact_email_is_rejected(self):
  d=self.data();d.update(reflection='Kısa bir anı',contactEmail='kisi at example.org')
  with self.assertRaises(InvalidSubmission):self.manifest(d)
if __name__=='__main__':unittest.main()
