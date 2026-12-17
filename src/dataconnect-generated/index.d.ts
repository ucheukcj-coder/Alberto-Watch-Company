import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, ExecuteQueryOptions, MutationRef, MutationPromise, DataConnectSettings } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;
export const dataConnectSettings: DataConnectSettings;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface AddToCollectionData {
  collectionItem_insert: CollectionItem_Key;
}

export interface AddToCollectionVariables {
  collectionId: UUIDString;
  watchId: UUIDString;
}

export interface CollectionItem_Key {
  id: UUIDString;
  __typename?: 'CollectionItem_Key';
}

export interface CreateCollectionData {
  watchCollection_insert: WatchCollection_Key;
}

export interface CreateCollectionVariables {
  name?: string | null;
  description?: string | null;
}

export interface CreateOrderData {
  order_insert: Order_Key;
}

export interface CreateOrderItemData {
  orderItem_insert: OrderItem_Key;
}

export interface CreateOrderItemVariables {
  orderId: UUIDString;
  watchId: UUIDString;
  priceAtPurchase: number;
}

export interface CreateOrderVariables {
  status: string;
  totalAmount: number;
}

export interface CreateUserData {
  user_insert: User_Key;
}

export interface CreateUserVariables {
  email: string;
  fullName: string;
  shippingAddress: string;
  phoneNumber?: string | null;
}

export interface CreateWatchData {
  watch_insert: Watch_Key;
}

export interface CreateWatchVariables {
  brand: string;
  model: string;
  price: number;
  condition: string;
  movementType: string;
  imageUrl: string;
  caseMaterial?: string | null;
  complication?: string | null;
  manufacturingYear?: number | null;
}

export interface DeleteCollectionData {
  watchCollection_delete?: WatchCollection_Key | null;
}

export interface DeleteCollectionVariables {
  id: UUIDString;
}

export interface DeleteOrderData {
  order_delete?: Order_Key | null;
}

export interface DeleteOrderItemData {
  orderItem_delete?: OrderItem_Key | null;
}

export interface DeleteOrderItemVariables {
  id: UUIDString;
}

export interface DeleteOrderVariables {
  id: UUIDString;
}

export interface DeleteUserData {
  user_delete?: User_Key | null;
}

export interface DeleteWatchData {
  watch_delete?: Watch_Key | null;
}

export interface DeleteWatchVariables {
  id: UUIDString;
}

export interface GetCollectionData {
  watchCollection?: {
    name?: string | null;
    description?: string | null;
  };
}

export interface GetCollectionItemData {
  collectionItem?: {
    addedAt?: TimestampString | null;
    watch: {
      model: string;
    };
  };
}

export interface GetCollectionItemVariables {
  id: UUIDString;
}

export interface GetCollectionVariables {
  id: UUIDString;
}

export interface GetOrderData {
  order?: {
    status: string;
    totalAmount: number;
    createdAt: TimestampString;
  };
}

export interface GetOrderItemData {
  orderItem?: {
    priceAtPurchase: number;
    watch: {
      model: string;
    };
  };
}

export interface GetOrderItemVariables {
  id: UUIDString;
}

export interface GetOrderVariables {
  id: UUIDString;
}

export interface GetUserData {
  user?: {
    email: string;
    fullName: string;
    shippingAddress: string;
    phoneNumber?: string | null;
  };
}

export interface GetWatchData {
  watch?: {
    brand: string;
    model: string;
    price: number;
    imageUrl: string;
  };
}

export interface GetWatchVariables {
  id: UUIDString;
}

export interface ListCollectionItemsData {
  collectionItems: ({
    watch: {
      brand: string;
      model: string;
    };
  })[];
}

export interface ListCollectionItemsVariables {
  collectionId: UUIDString;
}

export interface ListMyCollectionsData {
  watchCollections: ({
    name?: string | null;
  })[];
}

export interface ListMyOrdersData {
  orders: ({
    status: string;
    totalAmount: number;
  })[];
}

export interface ListOrderItemsData {
  orderItems: ({
    priceAtPurchase: number;
    watch: {
      brand: string;
      model: string;
    };
  })[];
}

export interface ListOrderItemsVariables {
  orderId: UUIDString;
}

export interface ListUsersData {
  users: ({
    email: string;
    fullName: string;
  })[];
}

export interface ListWatchesData {
  watches: ({
    brand: string;
    model: string;
    price: number;
  })[];
}

export interface OrderItem_Key {
  id: UUIDString;
  __typename?: 'OrderItem_Key';
}

export interface Order_Key {
  id: UUIDString;
  __typename?: 'Order_Key';
}

export interface RemoveFromCollectionData {
  collectionItem_delete?: CollectionItem_Key | null;
}

export interface RemoveFromCollectionVariables {
  id: UUIDString;
}

export interface UpdateCollectionData {
  watchCollection_update?: WatchCollection_Key | null;
}

export interface UpdateCollectionItemData {
  collectionItem_update?: CollectionItem_Key | null;
}

export interface UpdateCollectionItemVariables {
  id: UUIDString;
  addedAt: TimestampString;
}

export interface UpdateCollectionVariables {
  id: UUIDString;
  name?: string | null;
}

export interface UpdateOrderData {
  order_update?: Order_Key | null;
}

export interface UpdateOrderItemData {
  orderItem_update?: OrderItem_Key | null;
}

export interface UpdateOrderItemVariables {
  id: UUIDString;
  price: number;
}

export interface UpdateOrderVariables {
  id: UUIDString;
  status?: string | null;
}

export interface UpdateUserData {
  user_update?: User_Key | null;
}

export interface UpdateUserVariables {
  fullName?: string | null;
  shippingAddress?: string | null;
  phoneNumber?: string | null;
}

export interface UpdateWatchData {
  watch_update?: Watch_Key | null;
}

export interface UpdateWatchVariables {
  id: UUIDString;
  price?: number | null;
}

export interface User_Key {
  id: UUIDString;
  __typename?: 'User_Key';
}

export interface WatchCollection_Key {
  id: UUIDString;
  __typename?: 'WatchCollection_Key';
}

export interface Watch_Key {
  id: UUIDString;
  __typename?: 'Watch_Key';
}

interface CreateUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateUserVariables): MutationRef<CreateUserData, CreateUserVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateUserVariables): MutationRef<CreateUserData, CreateUserVariables>;
  operationName: string;
}
export const createUserRef: CreateUserRef;

export function createUser(vars: CreateUserVariables): MutationPromise<CreateUserData, CreateUserVariables>;
export function createUser(dc: DataConnect, vars: CreateUserVariables): MutationPromise<CreateUserData, CreateUserVariables>;

interface UpdateUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars?: UpdateUserVariables): MutationRef<UpdateUserData, UpdateUserVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars?: UpdateUserVariables): MutationRef<UpdateUserData, UpdateUserVariables>;
  operationName: string;
}
export const updateUserRef: UpdateUserRef;

export function updateUser(vars?: UpdateUserVariables): MutationPromise<UpdateUserData, UpdateUserVariables>;
export function updateUser(dc: DataConnect, vars?: UpdateUserVariables): MutationPromise<UpdateUserData, UpdateUserVariables>;

interface DeleteUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<DeleteUserData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<DeleteUserData, undefined>;
  operationName: string;
}
export const deleteUserRef: DeleteUserRef;

export function deleteUser(): MutationPromise<DeleteUserData, undefined>;
export function deleteUser(dc: DataConnect): MutationPromise<DeleteUserData, undefined>;

interface GetUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetUserData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetUserData, undefined>;
  operationName: string;
}
export const getUserRef: GetUserRef;

export function getUser(options?: ExecuteQueryOptions): QueryPromise<GetUserData, undefined>;
export function getUser(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetUserData, undefined>;

interface ListUsersRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListUsersData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListUsersData, undefined>;
  operationName: string;
}
export const listUsersRef: ListUsersRef;

export function listUsers(options?: ExecuteQueryOptions): QueryPromise<ListUsersData, undefined>;
export function listUsers(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListUsersData, undefined>;

interface CreateWatchRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateWatchVariables): MutationRef<CreateWatchData, CreateWatchVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateWatchVariables): MutationRef<CreateWatchData, CreateWatchVariables>;
  operationName: string;
}
export const createWatchRef: CreateWatchRef;

export function createWatch(vars: CreateWatchVariables): MutationPromise<CreateWatchData, CreateWatchVariables>;
export function createWatch(dc: DataConnect, vars: CreateWatchVariables): MutationPromise<CreateWatchData, CreateWatchVariables>;

interface UpdateWatchRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateWatchVariables): MutationRef<UpdateWatchData, UpdateWatchVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateWatchVariables): MutationRef<UpdateWatchData, UpdateWatchVariables>;
  operationName: string;
}
export const updateWatchRef: UpdateWatchRef;

export function updateWatch(vars: UpdateWatchVariables): MutationPromise<UpdateWatchData, UpdateWatchVariables>;
export function updateWatch(dc: DataConnect, vars: UpdateWatchVariables): MutationPromise<UpdateWatchData, UpdateWatchVariables>;

interface DeleteWatchRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteWatchVariables): MutationRef<DeleteWatchData, DeleteWatchVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteWatchVariables): MutationRef<DeleteWatchData, DeleteWatchVariables>;
  operationName: string;
}
export const deleteWatchRef: DeleteWatchRef;

export function deleteWatch(vars: DeleteWatchVariables): MutationPromise<DeleteWatchData, DeleteWatchVariables>;
export function deleteWatch(dc: DataConnect, vars: DeleteWatchVariables): MutationPromise<DeleteWatchData, DeleteWatchVariables>;

interface GetWatchRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetWatchVariables): QueryRef<GetWatchData, GetWatchVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetWatchVariables): QueryRef<GetWatchData, GetWatchVariables>;
  operationName: string;
}
export const getWatchRef: GetWatchRef;

export function getWatch(vars: GetWatchVariables, options?: ExecuteQueryOptions): QueryPromise<GetWatchData, GetWatchVariables>;
export function getWatch(dc: DataConnect, vars: GetWatchVariables, options?: ExecuteQueryOptions): QueryPromise<GetWatchData, GetWatchVariables>;

interface ListWatchesRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListWatchesData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListWatchesData, undefined>;
  operationName: string;
}
export const listWatchesRef: ListWatchesRef;

export function listWatches(options?: ExecuteQueryOptions): QueryPromise<ListWatchesData, undefined>;
export function listWatches(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListWatchesData, undefined>;

interface CreateOrderRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateOrderVariables): MutationRef<CreateOrderData, CreateOrderVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateOrderVariables): MutationRef<CreateOrderData, CreateOrderVariables>;
  operationName: string;
}
export const createOrderRef: CreateOrderRef;

export function createOrder(vars: CreateOrderVariables): MutationPromise<CreateOrderData, CreateOrderVariables>;
export function createOrder(dc: DataConnect, vars: CreateOrderVariables): MutationPromise<CreateOrderData, CreateOrderVariables>;

interface UpdateOrderRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateOrderVariables): MutationRef<UpdateOrderData, UpdateOrderVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateOrderVariables): MutationRef<UpdateOrderData, UpdateOrderVariables>;
  operationName: string;
}
export const updateOrderRef: UpdateOrderRef;

export function updateOrder(vars: UpdateOrderVariables): MutationPromise<UpdateOrderData, UpdateOrderVariables>;
export function updateOrder(dc: DataConnect, vars: UpdateOrderVariables): MutationPromise<UpdateOrderData, UpdateOrderVariables>;

interface DeleteOrderRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteOrderVariables): MutationRef<DeleteOrderData, DeleteOrderVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteOrderVariables): MutationRef<DeleteOrderData, DeleteOrderVariables>;
  operationName: string;
}
export const deleteOrderRef: DeleteOrderRef;

export function deleteOrder(vars: DeleteOrderVariables): MutationPromise<DeleteOrderData, DeleteOrderVariables>;
export function deleteOrder(dc: DataConnect, vars: DeleteOrderVariables): MutationPromise<DeleteOrderData, DeleteOrderVariables>;

interface GetOrderRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetOrderVariables): QueryRef<GetOrderData, GetOrderVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetOrderVariables): QueryRef<GetOrderData, GetOrderVariables>;
  operationName: string;
}
export const getOrderRef: GetOrderRef;

export function getOrder(vars: GetOrderVariables, options?: ExecuteQueryOptions): QueryPromise<GetOrderData, GetOrderVariables>;
export function getOrder(dc: DataConnect, vars: GetOrderVariables, options?: ExecuteQueryOptions): QueryPromise<GetOrderData, GetOrderVariables>;

interface ListMyOrdersRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListMyOrdersData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListMyOrdersData, undefined>;
  operationName: string;
}
export const listMyOrdersRef: ListMyOrdersRef;

export function listMyOrders(options?: ExecuteQueryOptions): QueryPromise<ListMyOrdersData, undefined>;
export function listMyOrders(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListMyOrdersData, undefined>;

interface CreateOrderItemRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateOrderItemVariables): MutationRef<CreateOrderItemData, CreateOrderItemVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateOrderItemVariables): MutationRef<CreateOrderItemData, CreateOrderItemVariables>;
  operationName: string;
}
export const createOrderItemRef: CreateOrderItemRef;

export function createOrderItem(vars: CreateOrderItemVariables): MutationPromise<CreateOrderItemData, CreateOrderItemVariables>;
export function createOrderItem(dc: DataConnect, vars: CreateOrderItemVariables): MutationPromise<CreateOrderItemData, CreateOrderItemVariables>;

interface UpdateOrderItemRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateOrderItemVariables): MutationRef<UpdateOrderItemData, UpdateOrderItemVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateOrderItemVariables): MutationRef<UpdateOrderItemData, UpdateOrderItemVariables>;
  operationName: string;
}
export const updateOrderItemRef: UpdateOrderItemRef;

export function updateOrderItem(vars: UpdateOrderItemVariables): MutationPromise<UpdateOrderItemData, UpdateOrderItemVariables>;
export function updateOrderItem(dc: DataConnect, vars: UpdateOrderItemVariables): MutationPromise<UpdateOrderItemData, UpdateOrderItemVariables>;

interface DeleteOrderItemRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteOrderItemVariables): MutationRef<DeleteOrderItemData, DeleteOrderItemVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteOrderItemVariables): MutationRef<DeleteOrderItemData, DeleteOrderItemVariables>;
  operationName: string;
}
export const deleteOrderItemRef: DeleteOrderItemRef;

export function deleteOrderItem(vars: DeleteOrderItemVariables): MutationPromise<DeleteOrderItemData, DeleteOrderItemVariables>;
export function deleteOrderItem(dc: DataConnect, vars: DeleteOrderItemVariables): MutationPromise<DeleteOrderItemData, DeleteOrderItemVariables>;

interface GetOrderItemRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetOrderItemVariables): QueryRef<GetOrderItemData, GetOrderItemVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetOrderItemVariables): QueryRef<GetOrderItemData, GetOrderItemVariables>;
  operationName: string;
}
export const getOrderItemRef: GetOrderItemRef;

export function getOrderItem(vars: GetOrderItemVariables, options?: ExecuteQueryOptions): QueryPromise<GetOrderItemData, GetOrderItemVariables>;
export function getOrderItem(dc: DataConnect, vars: GetOrderItemVariables, options?: ExecuteQueryOptions): QueryPromise<GetOrderItemData, GetOrderItemVariables>;

interface ListOrderItemsRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListOrderItemsVariables): QueryRef<ListOrderItemsData, ListOrderItemsVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListOrderItemsVariables): QueryRef<ListOrderItemsData, ListOrderItemsVariables>;
  operationName: string;
}
export const listOrderItemsRef: ListOrderItemsRef;

export function listOrderItems(vars: ListOrderItemsVariables, options?: ExecuteQueryOptions): QueryPromise<ListOrderItemsData, ListOrderItemsVariables>;
export function listOrderItems(dc: DataConnect, vars: ListOrderItemsVariables, options?: ExecuteQueryOptions): QueryPromise<ListOrderItemsData, ListOrderItemsVariables>;

interface CreateCollectionRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars?: CreateCollectionVariables): MutationRef<CreateCollectionData, CreateCollectionVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars?: CreateCollectionVariables): MutationRef<CreateCollectionData, CreateCollectionVariables>;
  operationName: string;
}
export const createCollectionRef: CreateCollectionRef;

export function createCollection(vars?: CreateCollectionVariables): MutationPromise<CreateCollectionData, CreateCollectionVariables>;
export function createCollection(dc: DataConnect, vars?: CreateCollectionVariables): MutationPromise<CreateCollectionData, CreateCollectionVariables>;

interface UpdateCollectionRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateCollectionVariables): MutationRef<UpdateCollectionData, UpdateCollectionVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateCollectionVariables): MutationRef<UpdateCollectionData, UpdateCollectionVariables>;
  operationName: string;
}
export const updateCollectionRef: UpdateCollectionRef;

export function updateCollection(vars: UpdateCollectionVariables): MutationPromise<UpdateCollectionData, UpdateCollectionVariables>;
export function updateCollection(dc: DataConnect, vars: UpdateCollectionVariables): MutationPromise<UpdateCollectionData, UpdateCollectionVariables>;

interface DeleteCollectionRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteCollectionVariables): MutationRef<DeleteCollectionData, DeleteCollectionVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteCollectionVariables): MutationRef<DeleteCollectionData, DeleteCollectionVariables>;
  operationName: string;
}
export const deleteCollectionRef: DeleteCollectionRef;

export function deleteCollection(vars: DeleteCollectionVariables): MutationPromise<DeleteCollectionData, DeleteCollectionVariables>;
export function deleteCollection(dc: DataConnect, vars: DeleteCollectionVariables): MutationPromise<DeleteCollectionData, DeleteCollectionVariables>;

interface GetCollectionRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetCollectionVariables): QueryRef<GetCollectionData, GetCollectionVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetCollectionVariables): QueryRef<GetCollectionData, GetCollectionVariables>;
  operationName: string;
}
export const getCollectionRef: GetCollectionRef;

export function getCollection(vars: GetCollectionVariables, options?: ExecuteQueryOptions): QueryPromise<GetCollectionData, GetCollectionVariables>;
export function getCollection(dc: DataConnect, vars: GetCollectionVariables, options?: ExecuteQueryOptions): QueryPromise<GetCollectionData, GetCollectionVariables>;

interface ListMyCollectionsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListMyCollectionsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListMyCollectionsData, undefined>;
  operationName: string;
}
export const listMyCollectionsRef: ListMyCollectionsRef;

export function listMyCollections(options?: ExecuteQueryOptions): QueryPromise<ListMyCollectionsData, undefined>;
export function listMyCollections(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListMyCollectionsData, undefined>;

interface AddToCollectionRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: AddToCollectionVariables): MutationRef<AddToCollectionData, AddToCollectionVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: AddToCollectionVariables): MutationRef<AddToCollectionData, AddToCollectionVariables>;
  operationName: string;
}
export const addToCollectionRef: AddToCollectionRef;

export function addToCollection(vars: AddToCollectionVariables): MutationPromise<AddToCollectionData, AddToCollectionVariables>;
export function addToCollection(dc: DataConnect, vars: AddToCollectionVariables): MutationPromise<AddToCollectionData, AddToCollectionVariables>;

interface RemoveFromCollectionRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: RemoveFromCollectionVariables): MutationRef<RemoveFromCollectionData, RemoveFromCollectionVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: RemoveFromCollectionVariables): MutationRef<RemoveFromCollectionData, RemoveFromCollectionVariables>;
  operationName: string;
}
export const removeFromCollectionRef: RemoveFromCollectionRef;

export function removeFromCollection(vars: RemoveFromCollectionVariables): MutationPromise<RemoveFromCollectionData, RemoveFromCollectionVariables>;
export function removeFromCollection(dc: DataConnect, vars: RemoveFromCollectionVariables): MutationPromise<RemoveFromCollectionData, RemoveFromCollectionVariables>;

interface UpdateCollectionItemRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateCollectionItemVariables): MutationRef<UpdateCollectionItemData, UpdateCollectionItemVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateCollectionItemVariables): MutationRef<UpdateCollectionItemData, UpdateCollectionItemVariables>;
  operationName: string;
}
export const updateCollectionItemRef: UpdateCollectionItemRef;

export function updateCollectionItem(vars: UpdateCollectionItemVariables): MutationPromise<UpdateCollectionItemData, UpdateCollectionItemVariables>;
export function updateCollectionItem(dc: DataConnect, vars: UpdateCollectionItemVariables): MutationPromise<UpdateCollectionItemData, UpdateCollectionItemVariables>;

interface GetCollectionItemRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetCollectionItemVariables): QueryRef<GetCollectionItemData, GetCollectionItemVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetCollectionItemVariables): QueryRef<GetCollectionItemData, GetCollectionItemVariables>;
  operationName: string;
}
export const getCollectionItemRef: GetCollectionItemRef;

export function getCollectionItem(vars: GetCollectionItemVariables, options?: ExecuteQueryOptions): QueryPromise<GetCollectionItemData, GetCollectionItemVariables>;
export function getCollectionItem(dc: DataConnect, vars: GetCollectionItemVariables, options?: ExecuteQueryOptions): QueryPromise<GetCollectionItemData, GetCollectionItemVariables>;

interface ListCollectionItemsRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListCollectionItemsVariables): QueryRef<ListCollectionItemsData, ListCollectionItemsVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListCollectionItemsVariables): QueryRef<ListCollectionItemsData, ListCollectionItemsVariables>;
  operationName: string;
}
export const listCollectionItemsRef: ListCollectionItemsRef;

export function listCollectionItems(vars: ListCollectionItemsVariables, options?: ExecuteQueryOptions): QueryPromise<ListCollectionItemsData, ListCollectionItemsVariables>;
export function listCollectionItems(dc: DataConnect, vars: ListCollectionItemsVariables, options?: ExecuteQueryOptions): QueryPromise<ListCollectionItemsData, ListCollectionItemsVariables>;

