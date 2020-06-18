const { DataSource } = require('apollo-datasource')

class TotemAPI extends DataSource {
  constructor({ store }) {
    super()
    this.store = store
  }

  /**
   * This is a function that gets called by ApolloServer when being setup.
   * This function gets called with the datasource config including things
   * like caches and context. We'll assign this.context to the request context
   * here, so we can know about the user making requests
   */
  initialize(config) {
    this.context = config.context
  }

  async getGrupoProductos() {
    const store = await this.store
    const response = await store.grupoProducto.findAll({
      where: {
        activo: true
      },
      include: [
        {
          model: store.producto,
          required: false,
          include: [
            {
              model: store.tipoCoccion,
              as: 'tiposCocciones',
              required: false
            },
            {
              model: store.tipoPan,
              as: 'tiposPanes',
              required: false
            },
            store.aderezo,
            store.agregado
          ]
        }
      ]
    })
    return Array.isArray(response) ? response : []
  }

  async getPostres() {
    const store = await this.store
    var response = await store.grupoProducto.findAll({
      where: { activo: true, descripcion: 'POSTRES' },
      include: [
        {
          model: store.producto,
          required: false,
          include: [
            {
              model: store.tipoCoccion,
              as: 'tiposCocciones',
              required: false
            },
            {
              model: store.tipoPan,
              as: 'tiposPanes',
              required: false
            },
            store.aderezo,
            store.agregado
          ]
        }
      ]
    })
    response = response[0].productos
    return Array.isArray(response) ? response : []
  }

  async getPapasFritas() {
    const store = await this.store
    const response = await store.papasFritas.findAll({
      where: {
        activo: true
      },
      include: [
        {
          model: store.agregado,
          as: 'agregados'
        }
      ]
    })
    return Array.isArray(response) ? response : []
  }

  async getTipoBebidas() {
    const store = await this.store
    const response = await store.tipoBebida.findAll({
      where: {
        activo: true
      },
      include: [
        {
          model: store.bebida,
          as: 'bebidas'
        }
      ],
      order: [['orden', 'ASC']]
    })
    return Array.isArray(response) ? response : []
  }

  async getBebidas() {
    const store = await this.store
    const response = await store.bebida.findAll({
      where: {
        activo: true
      }
    })
    return Array.isArray(response) ? response : []
  }
  async getTamanios() {
    const store = await this.store
    const response = await store.tamanio.findAll()
    return Array.isArray(response) ? response : []
  }

  async getBebidasTamanios() {
    const store = await this.store
    const response = await store.bebidaTamanio.findAll()
    return Array.isArray(response) ? response : []
  }

  async getPromociones() {
    const store = await this.store
    const response = await store.promocion.findAll({
      where: {
        activo: true
      }
    })
    return Array.isArray(response) ? response : []
  }

  async getDestacados() {
    const store = await this.store
    const response = await store.destacado.findAll({
      include: [{ model: store.grupoProducto, as: 'grupoProducto' }],
      where: {
        activo: true
      }
    })
    return Array.isArray(response) ? response : []
  }

  async getTiposCocciones() {
    const store = await this.store
    const response = await store.tipoCoccion.findAll()
    return Array.isArray(response) ? response : []
  }

  async getTiposPanes() {
    const store = await this.store
    const response = await store.tipoPan.findAll()
    return Array.isArray(response) ? response : []
  }

  async getAderezos() {
    const store = await this.store
    const response = await store.aderezo.findAll()
    return Array.isArray(response) ? response : []
  }

  async getAgregados(plataforma) {
    const store = await this.store
    const filter =
      plataforma === 'tablet' ? { paraTablet: true } : { paraTotem: true }
    const response = await store.agregado.findAll({ where: filter })
    return Array.isArray(response) ? response : []
  }

  async realizarPedido(pedido) {
    const store = await this.store
    const pedidoObj = await store.pedido.build({
      nombreCliente: pedido.nombreCliente,
      productos: getProductoString(pedido.productos).concat(
        getPapasFritasString(pedido.papasFritas)
      ),
      bebidas: getBebidasString(pedido.bebidas)
    })
    const pedidoSaved = await pedidoObj.save()

    return {
      pedido: { ...pedidoSaved, id: pedidoSaved.id },
      mensaje: 'pedido realizado',
      success: true
    }
  }

  async getFormasDePago() {
    const store = await this.store
    const response = await store.formaDePago.findAll()
    return Array.isArray(response) ? response : []
  }
}

function getProductoString(productos) {
  if (!Array.isArray(productos)) {
    return ''
  }
  return productos.reduce(
    (accumulator, producto) =>
      accumulator
        .concat(
          producto.cantidad
            .toString()
            .concat(' ')
            .concat(
              producto.descripcion
                .concat('. ')
                .concat(
                  producto.tipoCoccion.descripcion
                    ? ' coccion: '
                        .concat(producto.tipoCoccion.descripcion)
                        .concat('. ')
                    : ''
                )
                .concat(
                  producto.tipoPan.descripcion
                    ? ' con pan: '
                        .concat(producto.tipoPan.descripcion)
                        .concat('. ')
                    : ''
                )
                .concat(
                  producto.aderezos.length
                    ? ' aderezos:'.concat(
                        producto.aderezos
                          .map(({ descripcion }) => descripcion)
                          .join(',')
                          .concat('. ')
                      )
                    : ''
                )
                .concat(
                  producto.agregados.length
                    ? ' agregados:'.concat(
                        producto.agregados
                          .map(({ descripcion }) => descripcion)
                          .join(',')
                          .concat('.')
                      )
                    : ''
                )
            )
            .concat('')
        )
        .concat(' // '),
    ''
  )
}

function getPapasFritasString(papasFritas) {
  if (!Array.isArray(papasFritas)) {
    return ''
  }
  return papasFritas.reduce(
    (accumulator, papasFrita) =>
      accumulator
        .concat(
          papasFrita.cantidad
            .toString()
            .concat(' ')
            .concat(
              papasFrita.descripcion.concat('. ').concat(
                papasFrita.agregados.length
                  ? ' agregados:'.concat(
                      papasFrita.agregados
                        .map(({ descripcion }) => descripcion)
                        .join(',')
                        .concat('. ')
                    )
                  : ''
              )
            )
        )
        .concat(' // '),
    ''
  )
}

function getBebidasString(bebidas) {
  if (!Array.isArray(bebidas)) {
    return ''
  }
  return bebidas.reduce(
    (accumulator, bebida) =>
      accumulator
        .concat(
          bebida.cantidad
            .toString()
            .concat(' ')
            .concat(
              bebida.descripcion
                .concat('. ')
                .concat(
                  bebida.tamanio
                    ? ' tamanio:'.concat(bebida.tamanio.descripcion)
                    : ''
                )
            )
        )
        .concat(' // '),
    ''
  )
}

module.exports = TotemAPI
