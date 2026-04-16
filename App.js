import { StatusBar } from 'expo-status-bar';
import { useMemo, useState } from 'react';
import {
  Alert,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';

const produtos = [
  {
    nome: 'Hamburguer',
    preco: 22,
    imagem: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
  },
  {
    nome: 'Pizza',
    preco: 30,
    imagem: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
  },
  {
    nome: 'Hot Dog',
    preco: 18,
    imagem: 'https://images.unsplash.com/photo-1612392062798-38e2acfd909c?auto=format&fit=crop&w=800&q=80',
  },
];

const bebidas = [
  {
    nome: 'Refrigerante',
    preco: 8,
    imagem: 'https://images.unsplash.com/photo-1581006852262-e4307cf6283a?auto=format&fit=crop&w=800&q=80',
  },
  {
    nome: 'Suco',
    preco: 7,
    imagem: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&w=800&q=80',
  },
  {
    nome: 'Agua',
    preco: 5,
    imagem: 'https://images.unsplash.com/photo-1564419320461-6870880221ad?auto=format&fit=crop&w=800&q=80',
  },
];

export default function App() {
  const [produtoSelecionado, setProdutoSelecionado] = useState(produtos[0].nome);
  const [bebidaSelecionada, setBebidaSelecionada] = useState(bebidas[0].nome);

  const produtoAtual = useMemo(
    () => produtos.find((item) => item.nome === produtoSelecionado),
    [produtoSelecionado]
  );

  const bebidaAtual = useMemo(
    () => bebidas.find((item) => item.nome === bebidaSelecionada),
    [bebidaSelecionada]
  );

  const total = useMemo(() => produtoAtual.preco + bebidaAtual.preco, [produtoAtual, bebidaAtual]);

  function confirmarPedido() {
    Alert.alert(
      'Pedido confirmado',
      `Pedido: ${produtoAtual.nome} + ${bebidaAtual.nome}\nTotal: R$ ${total.toFixed(2)}`
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />

      <ScrollView contentContainerStyle={styles.areaScroll}>
        <Text style={styles.titulo}>Aplicativo de Pedidos</Text>
        <Text style={styles.subtitulo}>Monte seu pedido escolhendo um produto e uma bebida.</Text>

        <View style={styles.blocoProduto}>
          <Text style={styles.label}>Escolha o produto</Text>
          <View style={styles.pickerBox}>
            <Picker
              selectedValue={produtoSelecionado}
              onValueChange={(itemValue) => setProdutoSelecionado(itemValue)}
            >
              {produtos.map((item) => (
                <Picker.Item key={item.nome} label={item.nome} value={item.nome} />
              ))}
            </Picker>
          </View>

          <Image source={{ uri: produtoAtual.imagem }} style={styles.imagem} />
          <Text style={styles.nomeItem}>{produtoAtual.nome}</Text>
          <Text style={styles.preco}>Preco: R$ {produtoAtual.preco.toFixed(2)}</Text>
        </View>

        <View style={styles.blocoBebida}>
          <Text style={styles.label}>Escolha a bebida</Text>
          <View style={styles.pickerBox}>
            <Picker
              selectedValue={bebidaSelecionada}
              onValueChange={(itemValue) => setBebidaSelecionada(itemValue)}
            >
              {bebidas.map((item) => (
                <Picker.Item key={item.nome} label={item.nome} value={item.nome} />
              ))}
            </Picker>
          </View>

          <Image source={{ uri: bebidaAtual.imagem }} style={styles.imagem} />
          <Text style={styles.nomeItem}>{bebidaAtual.nome}</Text>
          <Text style={styles.preco}>Preco: R$ {bebidaAtual.preco.toFixed(2)}</Text>
        </View>

        <View style={styles.resumo}>
          <Text style={styles.resumoTitulo}>Pedido final</Text>
          <Text style={styles.resumoTexto}>
            Pedido: {produtoAtual.nome} + {bebidaAtual.nome}
          </Text>
          <Text style={styles.total}>Total: R$ {total.toFixed(2)}</Text>
        </View>

        <TouchableOpacity style={styles.botao} onPress={confirmarPedido} activeOpacity={0.85}>
          <Text style={styles.botaoTexto}>Confirmar pedido</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff7ed',
  },
  areaScroll: {
    padding: 20,
    paddingBottom: 40,
  },
  titulo: {
    fontSize: 30,
    fontWeight: '700',
    color: '#7c2d12',
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 8,
  },
  subtitulo: {
    fontSize: 15,
    color: '#9a3412',
    textAlign: 'center',
    marginBottom: 24,
  },
  blocoProduto: {
    backgroundColor: '#ffedd5',
    borderRadius: 18,
    padding: 18,
    marginBottom: 18,
  },
  blocoBebida: {
    backgroundColor: '#dbeafe',
    borderRadius: 18,
    padding: 18,
    marginBottom: 18,
  },
  label: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: 10,
  },
  pickerBox: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    overflow: 'hidden',
    marginBottom: 16,
  },
  imagem: {
    width: '100%',
    height: 180,
    borderRadius: 16,
    marginBottom: 12,
  },
  nomeItem: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 6,
    textAlign: 'center',
  },
  preco: {
    fontSize: 16,
    color: '#374151',
    textAlign: 'center',
  },
  resumo: {
    backgroundColor: '#dcfce7',
    borderRadius: 18,
    padding: 20,
    marginBottom: 20,
  },
  resumoTitulo: {
    fontSize: 20,
    fontWeight: '700',
    color: '#166534',
    marginBottom: 10,
    textAlign: 'center',
  },
  resumoTexto: {
    fontSize: 16,
    color: '#14532d',
    textAlign: 'center',
    marginBottom: 8,
  },
  total: {
    fontSize: 22,
    fontWeight: '700',
    color: '#166534',
    textAlign: 'center',
  },
  botao: {
    backgroundColor: '#ea580c',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
  },
  botaoTexto: {
    color: '#ffffff',
    fontSize: 17,
    fontWeight: '700',
  },
});
