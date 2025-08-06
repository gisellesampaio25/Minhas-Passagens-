
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export default function App() {
  const [destinos, setDestinos] = useState([]);
  const [novoDestino, setNovoDestino] = useState("");
  const [novaEntrada, setNovaEntrada] = useState({ data: "", preco: "", link: "", obs: "" });

  const adicionarDestino = () => {
    if (novoDestino.trim()) {
      setDestinos([...destinos, { nome: novoDestino, registros: [] }]);
      setNovoDestino("");
    }
  };

  const adicionarRegistro = (index) => {
    const novosDestinos = [...destinos];
    novosDestinos[index].registros.push({ ...novaEntrada });
    setDestinos(novosDestinos);
    setNovaEntrada({ data: "", preco: "", link: "", obs: "" });
  };

  return (
    <div className="p-4 space-y-6">
      <h1 className="text-2xl font-bold">✈️ Controle de Promoções de Passagens</h1>

      <div className="flex gap-2">
        <Input
          placeholder="Novo destino (ex: Lisboa)"
          value={novoDestino}
          onChange={(e) => setNovoDestino(e.target.value)}
        />
        <Button onClick={adicionarDestino}>Adicionar destino</Button>
      </div>

      {destinos.map((destino, index) => (
        <Card key={index} className="p-4">
          <h2 className="text-xl font-semibold mb-2">📍 {destino.nome}</h2>
          {destino.registros.map((registro, i) => (
            <Card key={i} className="mb-2 p-2 bg-gray-100">
              <CardContent className="text-sm">
                <p><strong>Data:</strong> {registro.data}</p>
                <p><strong>Preço:</strong> {registro.preco}</p>
                <p><strong>Link:</strong> <a href={registro.link} className="text-blue-600 underline" target="_blank">{registro.link}</a></p>
                <p><strong>Obs:</strong> {registro.obs}</p>
              </CardContent>
            </Card>
          ))}

          <div className="grid grid-cols-1 md:grid-cols-4 gap-2 mt-4">
            <Input
              placeholder="Data desejada"
              value={novaEntrada.data}
              onChange={(e) => setNovaEntrada({ ...novaEntrada, data: e.target.value })}
            />
            <Input
              placeholder="Preço encontrado"
              value={novaEntrada.preco}
              onChange={(e) => setNovaEntrada({ ...novaEntrada, preco: e.target.value })}
            />
            <Input
              placeholder="Link da promoção"
              value={novaEntrada.link}
              onChange={(e) => setNovaEntrada({ ...novaEntrada, link: e.target.value })}
            />
            <Textarea
              placeholder="Observações"
              value={novaEntrada.obs}
              onChange={(e) => setNovaEntrada({ ...novaEntrada, obs: e.target.value })}
            />
          </div>
          <Button className="mt-2" onClick={() => adicionarRegistro(index)}>
            Salvar registro
          </Button>
        </Card>
      ))}
    </div>
  );
}
