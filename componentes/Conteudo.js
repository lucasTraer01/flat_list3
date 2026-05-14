import React from "react";
import { View, Text, FlatList } from 'react-native';
import { estilos } from "../styleSheet/estilos";
import cachorros from '../dados/cachorros.json';

function Conteudo() {

  function recuperaId(item) {
    return item.id;
  }

  function mostrarItem({ item }) {
    return (
      <View style={estilos.card}>
        <Text style={estilos.raca}>{item.raca}</Text>
        <Text style={estilos.info}><Text style={estilos.infoLabel}>Origem: </Text>{item.origem}</Text>
        <Text style={estilos.info}><Text style={estilos.infoLabel}>Peso: </Text>{item.peso}</Text>
        <Text style={estilos.info}><Text style={estilos.infoLabel}>Altura: </Text>{item.altura}</Text>
      </View>
    );
  }

  function mostrarSeparador() {
    return (
      <View style={estilos.separador} />
    );
  }

  function mostrarCabecalho() {
    return (
      <Text style={estilos.cabecalhoLista}>12 Raças pelo Mundo</Text>
    );
  }

  function mostrarRodape() {
    return (
      <View style={{ height: 16 }} />
    );
  }

  return (
    <FlatList
      style={estilos.lista}
      data={cachorros}
      keyExtractor={recuperaId}
      renderItem={mostrarItem}
      ItemSeparatorComponent={mostrarSeparador}
      ListHeaderComponent={mostrarCabecalho}
      ListFooterComponent={mostrarRodape}
    />
  );
}

export default Conteudo;
