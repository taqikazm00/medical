export const denials = [
  { code: 'CO-16', plain: 'Something on the claim is missing or wrong.', detail: 'The payer could not process it as sent. A second remark code should say which piece of information they need.', next: 'Find the paired remark code, correct that detail and resubmit.' },
  { code: 'CO-11', plain: 'The diagnosis doesn’t explain the procedure.', detail: 'The two codes don’t fit together in the payer’s eyes, even if the care made perfect sense in the room.', next: 'Compare the note with both codes and the link between them, then correct the claim or appeal.' },
  { code: 'CO-197', plain: 'Approval wasn’t on file.', detail: 'The service needed prior authorization, notification or pre-treatment review, and the payer has no record of it.', next: 'Check the payer’s rules and any authorization number you already have before resubmitting.' },
]
