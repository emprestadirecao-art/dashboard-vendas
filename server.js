const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// 🔹 Conexão com MongoDB Atlas usando variável de ambiente
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("✅ Conectado ao MongoDB Atlas"))
.catch(err => console.error("❌ Erro ao conectar no MongoDB:", err));

// 🔹 Schema e Modelo
const VendaSchema = new mongoose.Schema({
  vendedor: String,
  tipo: String,
  valor: Number,
  data: { type: Date, default: Date.now }
});

const Venda = mongoose.model("Venda", VendaSchema);

// 🔹 Rota GET → retorna todas as vendas
app.get("/vendas", async (req, res) => {
  try {
    const vendas = await Venda.find();
    res.json(vendas);
  } catch (err) {
    res.status(500).json({ erro: "Erro ao buscar vendas" });
  }
});

// 🔹 Rota POST → adiciona uma nova venda
app.post("/vendas", async (req, res) => {
  try {
    const venda = new Venda(req.body);
    await venda.save();
    res.json({ mensagem: "Venda salva com sucesso!" });
  } catch (err) {
    res.status(500).json({ erro: "Erro ao salvar venda" });
  }
});

// 🔹 Porta (Render define automaticamente via process.env.PORT)
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Servidor rodando na porta ${PORT}`));



