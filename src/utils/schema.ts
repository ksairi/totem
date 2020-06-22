export type Maybe<T> = T | null;
export type Exact<T extends { [key: string]: any }> = { [K in keyof T]: T[K] };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: string;
  String: string;
  Boolean: boolean;
  Int: number;
  Float: number;
  /** The `Upload` scalar type represents a file upload. */
  Upload: any;
};

export type Aderezo = {
  __typename?: "Aderezo";
  id?: Maybe<Scalars["ID"]>;
  descripcion?: Maybe<Scalars["String"]>;
  activo?: Maybe<Scalars["Boolean"]>;
  orden?: Maybe<Scalars["Int"]>;
  precio?: Maybe<Scalars["Float"]>;
};

export type Agregado = {
  __typename?: "Agregado";
  id?: Maybe<Scalars["ID"]>;
  descripcion?: Maybe<Scalars["String"]>;
  activo?: Maybe<Scalars["Boolean"]>;
  orden?: Maybe<Scalars["Int"]>;
  precio?: Maybe<Scalars["Float"]>;
  paraTablet?: Maybe<Scalars["Boolean"]>;
  paraTotem?: Maybe<Scalars["Boolean"]>;
};

export type Bebida = {
  __typename?: "Bebida";
  id?: Maybe<Scalars["ID"]>;
  descripcion?: Maybe<Scalars["String"]>;
  activo?: Maybe<Scalars["Boolean"]>;
  orden?: Maybe<Scalars["Int"]>;
  precio?: Maybe<Scalars["Float"]>;
  tamanios?: Maybe<Array<Maybe<BebidaTamanio>>>;
};

export type BebidaInput = {
  id?: Maybe<Scalars["ID"]>;
  descripcion?: Maybe<Scalars["String"]>;
  tamanio?: Maybe<CommonInput>;
  cantidad?: Maybe<Scalars["Int"]>;
};

export type BebidaTamanio = {
  __typename?: "BebidaTamanio";
  bebidaId?: Maybe<Scalars["Int"]>;
  tamanioId?: Maybe<Scalars["Int"]>;
  precio?: Maybe<Scalars["Float"]>;
};

export enum CacheControlScope {
  Public = "PUBLIC",
  Private = "PRIVATE",
}

export type CommonInput = {
  id?: Maybe<Scalars["ID"]>;
  descripcion?: Maybe<Scalars["String"]>;
};

export type Destacado = {
  __typename?: "Destacado";
  id?: Maybe<Scalars["ID"]>;
  descripcion?: Maybe<Scalars["String"]>;
  activo?: Maybe<Scalars["Boolean"]>;
  orden?: Maybe<Scalars["Int"]>;
  grupoProducto?: Maybe<GrupoProducto>;
};

export type FormaDePago = {
  __typename?: "FormaDePago";
  id?: Maybe<Scalars["ID"]>;
  descripcion?: Maybe<Scalars["String"]>;
  activo?: Maybe<Scalars["Boolean"]>;
  orden?: Maybe<Scalars["Int"]>;
};

export type GrupoProducto = {
  __typename?: "GrupoProducto";
  id?: Maybe<Scalars["ID"]>;
  descripcion?: Maybe<Scalars["String"]>;
  activo?: Maybe<Scalars["Boolean"]>;
  orden?: Maybe<Scalars["Int"]>;
  productos?: Maybe<Array<Maybe<Producto>>>;
};

export type Mutation = {
  __typename?: "Mutation";
  realizarPedido?: Maybe<PedidoRespuesta>;
};

export type MutationRealizarPedidoArgs = {
  pedido?: Maybe<PedidoInput>;
};

export type PapasFritas = {
  __typename?: "PapasFritas";
  id?: Maybe<Scalars["ID"]>;
  descripcion?: Maybe<Scalars["String"]>;
  activo?: Maybe<Scalars["Boolean"]>;
  orden?: Maybe<Scalars["Int"]>;
  precio?: Maybe<Scalars["Float"]>;
  agregados?: Maybe<Array<Maybe<Agregado>>>;
};

export type PapasFritasInput = {
  id?: Maybe<Scalars["ID"]>;
  descripcion?: Maybe<Scalars["String"]>;
  cantidad?: Maybe<Scalars["Int"]>;
  agregados: Array<Maybe<CommonInput>>;
};

export type Pedido = {
  __typename?: "Pedido";
  id?: Maybe<Scalars["ID"]>;
  nombreCliente: Scalars["String"];
  productos: Array<Maybe<Producto>>;
  bebidas: Array<Maybe<Bebida>>;
};

export type PedidoInput = {
  nombreCliente: Scalars["String"];
  productos?: Maybe<Array<Maybe<ProductoInput>>>;
  papasFritas?: Maybe<Array<Maybe<PapasFritasInput>>>;
  bebidas?: Maybe<Array<Maybe<BebidaInput>>>;
};

export type PedidoRespuesta = {
  __typename?: "PedidoRespuesta";
  success: Scalars["Boolean"];
  mensaje?: Maybe<Scalars["String"]>;
  pedido?: Maybe<Pedido>;
};

export type Producto = {
  __typename?: "Producto";
  id?: Maybe<Scalars["ID"]>;
  descripcion?: Maybe<Scalars["String"]>;
  activo?: Maybe<Scalars["Boolean"]>;
  precio?: Maybe<Scalars["Float"]>;
  esNuevo?: Maybe<Scalars["Boolean"]>;
  orden?: Maybe<Scalars["Int"]>;
  tiposCocciones?: Maybe<Array<Maybe<TipoCoccion>>>;
  tiposPanes?: Maybe<Array<Maybe<TipoPan>>>;
  aderezos?: Maybe<Array<Maybe<Aderezo>>>;
  agregados?: Maybe<Array<Maybe<Agregado>>>;
};

export type ProductoInput = {
  id?: Maybe<Scalars["ID"]>;
  descripcion?: Maybe<Scalars["String"]>;
  cantidad?: Maybe<Scalars["Int"]>;
  tipoCoccion?: Maybe<CommonInput>;
  tipoPan?: Maybe<CommonInput>;
  aderezos: Array<Maybe<CommonInput>>;
  agregados: Array<Maybe<CommonInput>>;
};

export type Promocion = {
  __typename?: "Promocion";
  id?: Maybe<Scalars["ID"]>;
  descripcion?: Maybe<Scalars["String"]>;
  activo?: Maybe<Scalars["Boolean"]>;
  orden?: Maybe<Scalars["Int"]>;
  grupoProducto?: Maybe<GrupoProducto>;
};

export type Query = {
  __typename?: "Query";
  gruposProductos: Array<Maybe<GrupoProducto>>;
  tiposCocciones: Array<Maybe<TipoCoccion>>;
  tiposPanes: Array<Maybe<TipoPan>>;
  aderezos: Array<Maybe<Aderezo>>;
  agregados: Array<Maybe<Agregado>>;
  papasFritas: Array<Maybe<PapasFritas>>;
  tipoBebidas: Array<Maybe<TipoBebida>>;
  bebidas: Array<Maybe<Bebida>>;
  tamanios: Array<Maybe<Tamanio>>;
  bebidasTamanios: Array<Maybe<BebidaTamanio>>;
  promociones: Array<Maybe<Promocion>>;
  destacados: Array<Maybe<Destacado>>;
  formasDePago: Array<Maybe<FormaDePago>>;
  postres: Array<Maybe<Producto>>;
};

export type QueryAgregadosArgs = {
  plataforma: Scalars["String"];
};

export type Tamanio = {
  __typename?: "Tamanio";
  id?: Maybe<Scalars["ID"]>;
  descripcion?: Maybe<Scalars["String"]>;
  orden?: Maybe<Scalars["Int"]>;
};

export type TipoBebida = {
  __typename?: "TipoBebida";
  id?: Maybe<Scalars["ID"]>;
  descripcion?: Maybe<Scalars["String"]>;
  bebidas?: Maybe<Array<Maybe<Bebida>>>;
  orden?: Maybe<Scalars["Int"]>;
};

export type TipoCoccion = {
  __typename?: "TipoCoccion";
  id?: Maybe<Scalars["ID"]>;
  descripcion?: Maybe<Scalars["String"]>;
  activo?: Maybe<Scalars["Boolean"]>;
  orden?: Maybe<Scalars["Int"]>;
};

export type TipoPan = {
  __typename?: "TipoPan";
  id?: Maybe<Scalars["ID"]>;
  descripcion?: Maybe<Scalars["String"]>;
  activo?: Maybe<Scalars["Boolean"]>;
  orden?: Maybe<Scalars["Int"]>;
  precio?: Maybe<Scalars["Float"]>;
};
