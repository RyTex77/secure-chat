export function generateCode(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let code = '';
  for (let i = 0; i < 12; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

export function generateSenderId(): string {
  const stored = localStorage.getItem('chat_sender_id');
  if (stored) return stored;
  
  const id = crypto.randomUUID();
  localStorage.setItem('chat_sender_id', id);
  return id;
}
