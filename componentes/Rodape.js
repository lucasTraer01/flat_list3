import React from "react";
import { View, Text } from 'react-native';
import { estilos } from "../styleSheet/estilos";

function Rodape() {
  return (
    <View style={estilos.rodape}>
      <Text style={estilos.rodapeTexto}>Raças de Cachorro</Text>
    </View>
  );
}

export default Rodape;
