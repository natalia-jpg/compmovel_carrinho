import { useLocalSearchParams } from "expo-router";
import { useContext, useRef } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { CartContext } from "../../context/CartContext";

const produtos = [
  { id: "1", nome: "Notebook", preco: 3000 },
  { id: "2", nome: "Mouse", preco: 100 },
  { id: "3", nome: "Teclado", preco: 200 },
];

export default function Produto() {
  const { id } = useLocalSearchParams();
  const { addToCart } = useContext(CartContext);

  const inputRef = useRef<TextInput>(null);

  const produto = produtos.find((p) => p.id === String(id));
  console.log(produto);

  return (
    <View style={{ padding: 20 }}>
      <Text>{produto?.nome}</Text>
      <Text>R$ {produto?.preco}</Text>

      <TextInput
        ref={inputRef}
        placeholder="Digite algo"
        style={{ borderWidth: 1 }}
      />

      <TouchableOpacity
  onPress={() => {
    console.log("clicou");
    addToCart(produto);
  }}
      >
        <Text>Adicionar</Text>
      </TouchableOpacity>
    </View>
  );
}