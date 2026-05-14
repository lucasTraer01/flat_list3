import React from "react";
import { View, Text, Image } from 'react-native';
import { estilos } from "../styleSheet/estilos";

function Cabecalho() {
  return (
    <View style={estilos.cabecalho}>
      <Image source={require('../img/cachorro.png')} style={estilos.cabecalhoImagem} />
      <Text style={estilos.cabecalhoTitulo}>Raças de Cachorro</Text>
      <Text style={estilos.cabecalhoSubtitulo}>Conheça as principais raças do mundo</Text>
    </View>
  );
}

export default Cabecalho;
