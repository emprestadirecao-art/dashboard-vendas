import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// 🔹 Banco de dados temporário (array em memória)
let vendas = [];

// rota de teste
app.get("/", (req, res) => {
  res.json({ msg: "🚀 API funcionando!" });
});

// rota para listar vendas
app.get("/vendas", (req, res) => {
  res.json(vendas);
});

// rota para salvar uma venda
app.post("/vendas", (req, res) => {
  const { vendedor, tipo, valor } = req.body;
  if (!vendedor || !tipo || !valor) {
    return res.status(400).json({ error: "Dados inválidos" });
  }

  const novaVenda = {
    id: vendas.length + 1,
    vendedor,
    tipo,
    valor,
    data: new Date().toISOString()
  };

  vendas.push(novaVenda);
  res.json({ status: "ok", venda: novaVenda });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ API rodando na porta ${PORT}`));


