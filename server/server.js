const { ApolloServer, gql } = require('apollo-server')
const { createStore } = require('./db')
const TotemAPI = require('./datasources/totem')
const express = require('express')

const store = createStore()

// The GraphQL schema
const typeDefs = gql`
  type GrupoProducto {
    id: ID
    descripcion: String
    activo: Boolean
    orden: Int
    productos: [Producto]
  }
  type Producto {
    id: ID
    descripcion: String
    activo: Boolean
    precio: Float
    esNuevo: Boolean
    orden: Int
    tiposCocciones: [TipoCoccion]
    tiposPanes: [TipoPan]
    aderezos: [Aderezo]
    agregados: [Agregado]
  }
  type TipoCoccion {
    id: ID
    descripcion: String
    activo: Boolean
    orden: Int
  }
  type TipoPan {
    id: ID
    descripcion: String
    activo: Boolean
    orden: Int
    precio: Float
  }
  type Aderezo {
    id: ID
    descripcion: String
    activo: Boolean
    orden: Int
    precio: Float
  }
  type Agregado {
    id: ID
    descripcion: String
    activo: Boolean
    orden: Int
    precio: Float
    paraTablet: Boolean
    paraTotem: Boolean
  }
  type PapasFritas {
    id: ID
    descripcion: String
    activo: Boolean
    orden: Int
    precio: Float
    agregados: [Agregado]
  }
  type TipoBebida {
    id: ID
    descripcion: String
    bebidas: [Bebida]
    orden: Int
  }
  type Bebida {
    id: ID
    descripcion: String
    activo: Boolean
    orden: Int
    precio: Float
    tamanios: [BebidaTamanio]
  }
  type Tamanio {
    id: ID
    descripcion: String
    orden: Int
  }

  type BebidaTamanio {
    bebidaId: Int
    tamanioId: Int
    precio: Float
  }

  type Promocion {
    id: ID
    descripcion: String
    activo: Boolean
    orden: Int
    grupoProducto: GrupoProducto
  }
  type Destacado {
    id: ID
    descripcion: String
    activo: Boolean
    orden: Int
    grupoProducto: GrupoProducto
  }
  type Pedido {
    id: ID
    nombreCliente: String!
    productos: [Producto]!
    bebidas: [Bebida]!
  }
  type PedidoRespuesta {
    success: Boolean!
    mensaje: String
    pedido: Pedido
  }

  type FormaDePago {
    id: ID
    descripcion: String
    activo: Boolean
    orden: Int
  }

  type Query {
    gruposProductos: [GrupoProducto]!
    tiposCocciones: [TipoCoccion]!
    tiposPanes: [TipoPan]!
    aderezos: [Aderezo]!
    agregados(plataforma: String!): [Agregado]!
    papasFritas: [PapasFritas]!
    tipoBebidas: [TipoBebida]!
    bebidas: [Bebida]!
    tamanios: [Tamanio]!
    bebidasTamanios: [BebidaTamanio]!
    promociones: [Promocion]!
    destacados: [Destacado]!
    formasDePago: [FormaDePago]!
    postres: [Producto]!
  }
  type Mutation {
    realizarPedido(pedido: PedidoInput): PedidoRespuesta
  }
  input ProductoInput {
    id: ID
    descripcion: String
    cantidad: Int
    tipoCoccion: CommonInput
    tipoPan: CommonInput
    aderezos: [CommonInput]!
    agregados: [CommonInput]!
  }
  input BebidaInput {
    id: ID
    descripcion: String
    tamanio: CommonInput
    cantidad: Int
  }
  input PapasFritasInput {
    id: ID
    descripcion: String
    cantidad: Int
    agregados: [CommonInput]!
  }
  input PedidoInput {
    nombreCliente: String!
    productos: [ProductoInput]
    papasFritas: [PapasFritasInput]
    bebidas: [BebidaInput]
  }
  input CommonInput {
    id: ID
    descripcion: String
  }
`

// A map of functions which return data for the schema.
const resolvers = {
  Query: {
    gruposProductos: (_, __, { dataSources }) =>
      dataSources.TotemAPI.getGrupoProductos(),

    tiposCocciones: (_, __, { dataSources }) =>
      dataSources.TotemAPI.getTiposCocciones(),

    tiposPanes: (_, __, { dataSources }) =>
      dataSources.TotemAPI.getTiposPanes(),

    aderezos: (_, __, { dataSources }) => dataSources.TotemAPI.getAderezos(),

    agregados: (_, { plataforma }, { dataSources }) =>
      dataSources.TotemAPI.getAgregados(plataforma),

    papasFritas: (_, __, { dataSources }) =>
      dataSources.TotemAPI.getPapasFritas(),

    tipoBebidas: (_, __, { dataSources }) =>
      dataSources.TotemAPI.getTipoBebidas(),

    bebidas: (_, __, { dataSources }) => dataSources.TotemAPI.getBebidas(),

    tamanios: (_, __, { dataSources }) => dataSources.TotemAPI.getTamanios(),

    bebidasTamanios: (_, __, { dataSources }) =>
      dataSources.TotemAPI.getBebidasTamanios(),

    promociones: (_, __, { dataSources }) =>
      dataSources.TotemAPI.getPromociones(),

    destacados: (_, __, { dataSources }) =>
      dataSources.TotemAPI.getDestacados(),

    formasDePago: (_, __, { dataSources }) =>
      dataSources.TotemAPI.getFormasDePago(),
    postres: (_, __, { dataSources }) => dataSources.TotemAPI.getPostres(),
  },
  Mutation: {
    realizarPedido: (_, { pedido }, { dataSources }) =>
      dataSources.TotemAPI.realizarPedido(pedido),
  },
}

// set up any dataSources our resolvers need
const dataSources = () => ({
  TotemAPI: new TotemAPI({ store }),
})

const server = new ApolloServer({
  typeDefs,
  resolvers,
  dataSources,
})

server.listen({ port: 4002 }).then(({ url }) => {
  console.log(`🚀 Apollo Server ready at ${url}`)
})

const app = express()
const port = 4001

app.use('/imgs', express.static('imgs'))
app.listen(port, () => console.log(`Image server ready on port ${port}!`))
