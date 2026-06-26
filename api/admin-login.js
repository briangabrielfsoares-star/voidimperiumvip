export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, message: 'Método não permitido.' });
  }

  const configuredEmail = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const configuredCode = process.env.ADMIN_ACCESS_CODE || '';
  const configuredName = process.env.ADMIN_NAME || 'Brian';

  if (!configuredEmail || !configuredCode) {
    return res.status(500).json({
      ok: false,
      message: 'Admin não configurado. Defina ADMIN_EMAIL e ADMIN_ACCESS_CODE na Vercel.'
    });
  }

  const { email, accessCode } = req.body || {};
  const incomingEmail = String(email || '').trim().toLowerCase();
  const incomingCode = String(accessCode || '');

  if (incomingEmail !== configuredEmail || incomingCode !== configuredCode) {
    return res.status(401).json({ ok: false, message: 'E-mail ou código de acesso incorreto.' });
  }

  return res.status(200).json({
    ok: true,
    email: configuredEmail,
    name: configuredName
  });
}
