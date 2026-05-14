import { StyleSheet } from 'react-native';

export const estilos = StyleSheet.create({

  // App.js
  fundo: {
    flex: 1,
    backgroundColor: '#fdf3e7',
    alignItems: 'center',
  },

  // Cabeçalho
  cabecalho: {
    width: '100%',
    backgroundColor: '#5d3a1a',
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 6,
    paddingTop: 30,
  },
  cabecalhoImagem: {
    width: 90,
    height: 90,
    resizeMode: 'contain',
    marginBottom: 8,
  },
  cabecalhoTitulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  cabecalhoSubtitulo: {
    fontSize: 14,
    color: '#f0d9b5',
    marginTop: 4,
  },

  // Rodapé
  rodape: {
    width: '100%',
    backgroundColor: '#5d3a1a',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
  },
  rodapeTexto: {
    color: '#f0d9b5',
    fontSize: 13,
  },

  // Conteudo / FlatList
  lista: {
    flex: 1,
    width: '100%',
    paddingHorizontal: 14,
  },

  // Cabeçalho da lista (ListHeaderComponent)
  cabecalhoLista: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#5d3a1a',
    textAlign: 'center',
    marginVertical: 14,
  },

  // Card de cada raça
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.18,
    shadowRadius: 4,
    padding: 14,
  },
  raca: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#5d3a1a',
    marginBottom: 6,
  },
  info: {
    fontSize: 14,
    color: '#8b5e3c',
    marginTop: 3,
  },
  infoLabel: {
    fontWeight: 'bold',
    color: '#5d3a1a',
  },

  // Separador entre itens
  separador: {
    height: 12,
  },
});
