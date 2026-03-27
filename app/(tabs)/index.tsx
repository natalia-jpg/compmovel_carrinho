import { Link } from "expo-router";
import { useContext } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { CartContext } from "../../context/CartContext";

const produtos = [
  { id: "1", nome: "Notebook", preco: 3000 },
  { id: "2", nome: "Mouse", preco: 100 },
  { id: "3", nome: "Teclado", preco: 200 },
];

export default function Home() {

  const { total, cart } = useContext(CartContext); // 👈 AQUI
  console.log("cart:", cart); // 👈 AQUI

  return (
    <View style={{ padding: 20 }}>
      {produtos.map((p) => (
        <Link key={p.id} href={`/produto/${p.id}`} asChild>
          <TouchableOpacity>
            <Text>{p.nome} - R$ {p.preco}</Text>
          </TouchableOpacity>
        </Link>
      ))}

      <Text>Total: R$ {total}</Text>
    </View>
  );
}