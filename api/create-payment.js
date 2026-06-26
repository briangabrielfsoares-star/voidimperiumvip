module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const token = process.env.MERCADO_PAGO_ACCESS_TOKEN;
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000');

  if (!token) {
    return res.status(200).json({
      demo: true,
      message: 'Mercado Pago ainda não foi ativado. Configure MERCADO_PAGO_ACCESS_TOKEN nas variáveis da Vercel.'
    });
  }

  try {
    const body = req.body || {};
    const items = Array.isArray(body.items) ? body.items : [];

    if (!items.length) {
      return res.status(400).json({ error: 'Carrinho vazio' });
    }

    const preference = {
      items: items.map((item) => ({
        title: String(item.title || 'Produto SHOPVOID').slice(0, 120),
        quantity: Math.max(Number(item.quantity || 1), 1),
        unit_price: Number(item.unit_price || 0),
        currency_id: 'BRL'
      })).filter((item) => item.unit_price > 0),
      payer: {
        name: body.customer?.name || undefined,
        email: body.customer?.email || undefined
      },
      back_urls: {
        success: `${baseUrl}/#/orders`,
        failure: `${baseUrl}/#/checkout`,
        pending: `${baseUrl}/#/orders`
      },
      auto_return: 'approved',
      statement_descriptor: 'SHOPVOID',
      metadata: {
        store: 'SHOPVOID',
        admin_email: 'briangabrielfsoares@gmail.com'
      }
    };

    const mpResponse = await fetch('https://api.mercadopago.com/checkout/preferences', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(preference)
    });

    const data = await mpResponse.json();

    if (!mpResponse.ok) {
      return res.status(mpResponse.status).json({
        error: 'Erro ao criar preferência no Mercado Pago',
        details: data
      });
    }

    return res.status(200).json({
      id: data.id,
      init_point: data.init_point,
      sandbox_init_point: data.sandbox_init_point
    });
  } catch (error) {
    return res.status(500).json({ error: 'Erro interno ao gerar pagamento', message: error.message });
  }
};
