import { CreateUserData, CreateUserVariables, UpdateUserData, UpdateUserVariables, DeleteUserData, GetUserData, ListUsersData, CreateWatchData, CreateWatchVariables, UpdateWatchData, UpdateWatchVariables, DeleteWatchData, DeleteWatchVariables, GetWatchData, GetWatchVariables, ListWatchesData, CreateOrderData, CreateOrderVariables, UpdateOrderData, UpdateOrderVariables, DeleteOrderData, DeleteOrderVariables, GetOrderData, GetOrderVariables, ListMyOrdersData, CreateOrderItemData, CreateOrderItemVariables, UpdateOrderItemData, UpdateOrderItemVariables, DeleteOrderItemData, DeleteOrderItemVariables, GetOrderItemData, GetOrderItemVariables, ListOrderItemsData, ListOrderItemsVariables, CreateCollectionData, CreateCollectionVariables, UpdateCollectionData, UpdateCollectionVariables, DeleteCollectionData, DeleteCollectionVariables, GetCollectionData, GetCollectionVariables, ListMyCollectionsData, AddToCollectionData, AddToCollectionVariables, RemoveFromCollectionData, RemoveFromCollectionVariables, UpdateCollectionItemData, UpdateCollectionItemVariables, GetCollectionItemData, GetCollectionItemVariables, ListCollectionItemsData, ListCollectionItemsVariables } from '../';
import { UseDataConnectQueryResult, useDataConnectQueryOptions, UseDataConnectMutationResult, useDataConnectMutationOptions} from '@tanstack-query-firebase/react/data-connect';
import { UseQueryResult, UseMutationResult} from '@tanstack/react-query';
import { DataConnect } from 'firebase/data-connect';
import { FirebaseError } from 'firebase/app';


export function useCreateUser(options?: useDataConnectMutationOptions<CreateUserData, FirebaseError, CreateUserVariables>): UseDataConnectMutationResult<CreateUserData, CreateUserVariables>;
export function useCreateUser(dc: DataConnect, options?: useDataConnectMutationOptions<CreateUserData, FirebaseError, CreateUserVariables>): UseDataConnectMutationResult<CreateUserData, CreateUserVariables>;

export function useUpdateUser(options?: useDataConnectMutationOptions<UpdateUserData, FirebaseError, UpdateUserVariables | void>): UseDataConnectMutationResult<UpdateUserData, UpdateUserVariables>;
export function useUpdateUser(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateUserData, FirebaseError, UpdateUserVariables | void>): UseDataConnectMutationResult<UpdateUserData, UpdateUserVariables>;

export function useDeleteUser(options?: useDataConnectMutationOptions<DeleteUserData, FirebaseError, void>): UseDataConnectMutationResult<DeleteUserData, undefined>;
export function useDeleteUser(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteUserData, FirebaseError, void>): UseDataConnectMutationResult<DeleteUserData, undefined>;

export function useGetUser(options?: useDataConnectQueryOptions<GetUserData>): UseDataConnectQueryResult<GetUserData, undefined>;
export function useGetUser(dc: DataConnect, options?: useDataConnectQueryOptions<GetUserData>): UseDataConnectQueryResult<GetUserData, undefined>;

export function useListUsers(options?: useDataConnectQueryOptions<ListUsersData>): UseDataConnectQueryResult<ListUsersData, undefined>;
export function useListUsers(dc: DataConnect, options?: useDataConnectQueryOptions<ListUsersData>): UseDataConnectQueryResult<ListUsersData, undefined>;

export function useCreateWatch(options?: useDataConnectMutationOptions<CreateWatchData, FirebaseError, CreateWatchVariables>): UseDataConnectMutationResult<CreateWatchData, CreateWatchVariables>;
export function useCreateWatch(dc: DataConnect, options?: useDataConnectMutationOptions<CreateWatchData, FirebaseError, CreateWatchVariables>): UseDataConnectMutationResult<CreateWatchData, CreateWatchVariables>;

export function useUpdateWatch(options?: useDataConnectMutationOptions<UpdateWatchData, FirebaseError, UpdateWatchVariables>): UseDataConnectMutationResult<UpdateWatchData, UpdateWatchVariables>;
export function useUpdateWatch(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateWatchData, FirebaseError, UpdateWatchVariables>): UseDataConnectMutationResult<UpdateWatchData, UpdateWatchVariables>;

export function useDeleteWatch(options?: useDataConnectMutationOptions<DeleteWatchData, FirebaseError, DeleteWatchVariables>): UseDataConnectMutationResult<DeleteWatchData, DeleteWatchVariables>;
export function useDeleteWatch(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteWatchData, FirebaseError, DeleteWatchVariables>): UseDataConnectMutationResult<DeleteWatchData, DeleteWatchVariables>;

export function useGetWatch(vars: GetWatchVariables, options?: useDataConnectQueryOptions<GetWatchData>): UseDataConnectQueryResult<GetWatchData, GetWatchVariables>;
export function useGetWatch(dc: DataConnect, vars: GetWatchVariables, options?: useDataConnectQueryOptions<GetWatchData>): UseDataConnectQueryResult<GetWatchData, GetWatchVariables>;

export function useListWatches(options?: useDataConnectQueryOptions<ListWatchesData>): UseDataConnectQueryResult<ListWatchesData, undefined>;
export function useListWatches(dc: DataConnect, options?: useDataConnectQueryOptions<ListWatchesData>): UseDataConnectQueryResult<ListWatchesData, undefined>;

export function useCreateOrder(options?: useDataConnectMutationOptions<CreateOrderData, FirebaseError, CreateOrderVariables>): UseDataConnectMutationResult<CreateOrderData, CreateOrderVariables>;
export function useCreateOrder(dc: DataConnect, options?: useDataConnectMutationOptions<CreateOrderData, FirebaseError, CreateOrderVariables>): UseDataConnectMutationResult<CreateOrderData, CreateOrderVariables>;

export function useUpdateOrder(options?: useDataConnectMutationOptions<UpdateOrderData, FirebaseError, UpdateOrderVariables>): UseDataConnectMutationResult<UpdateOrderData, UpdateOrderVariables>;
export function useUpdateOrder(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateOrderData, FirebaseError, UpdateOrderVariables>): UseDataConnectMutationResult<UpdateOrderData, UpdateOrderVariables>;

export function useDeleteOrder(options?: useDataConnectMutationOptions<DeleteOrderData, FirebaseError, DeleteOrderVariables>): UseDataConnectMutationResult<DeleteOrderData, DeleteOrderVariables>;
export function useDeleteOrder(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteOrderData, FirebaseError, DeleteOrderVariables>): UseDataConnectMutationResult<DeleteOrderData, DeleteOrderVariables>;

export function useGetOrder(vars: GetOrderVariables, options?: useDataConnectQueryOptions<GetOrderData>): UseDataConnectQueryResult<GetOrderData, GetOrderVariables>;
export function useGetOrder(dc: DataConnect, vars: GetOrderVariables, options?: useDataConnectQueryOptions<GetOrderData>): UseDataConnectQueryResult<GetOrderData, GetOrderVariables>;

export function useListMyOrders(options?: useDataConnectQueryOptions<ListMyOrdersData>): UseDataConnectQueryResult<ListMyOrdersData, undefined>;
export function useListMyOrders(dc: DataConnect, options?: useDataConnectQueryOptions<ListMyOrdersData>): UseDataConnectQueryResult<ListMyOrdersData, undefined>;

export function useCreateOrderItem(options?: useDataConnectMutationOptions<CreateOrderItemData, FirebaseError, CreateOrderItemVariables>): UseDataConnectMutationResult<CreateOrderItemData, CreateOrderItemVariables>;
export function useCreateOrderItem(dc: DataConnect, options?: useDataConnectMutationOptions<CreateOrderItemData, FirebaseError, CreateOrderItemVariables>): UseDataConnectMutationResult<CreateOrderItemData, CreateOrderItemVariables>;

export function useUpdateOrderItem(options?: useDataConnectMutationOptions<UpdateOrderItemData, FirebaseError, UpdateOrderItemVariables>): UseDataConnectMutationResult<UpdateOrderItemData, UpdateOrderItemVariables>;
export function useUpdateOrderItem(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateOrderItemData, FirebaseError, UpdateOrderItemVariables>): UseDataConnectMutationResult<UpdateOrderItemData, UpdateOrderItemVariables>;

export function useDeleteOrderItem(options?: useDataConnectMutationOptions<DeleteOrderItemData, FirebaseError, DeleteOrderItemVariables>): UseDataConnectMutationResult<DeleteOrderItemData, DeleteOrderItemVariables>;
export function useDeleteOrderItem(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteOrderItemData, FirebaseError, DeleteOrderItemVariables>): UseDataConnectMutationResult<DeleteOrderItemData, DeleteOrderItemVariables>;

export function useGetOrderItem(vars: GetOrderItemVariables, options?: useDataConnectQueryOptions<GetOrderItemData>): UseDataConnectQueryResult<GetOrderItemData, GetOrderItemVariables>;
export function useGetOrderItem(dc: DataConnect, vars: GetOrderItemVariables, options?: useDataConnectQueryOptions<GetOrderItemData>): UseDataConnectQueryResult<GetOrderItemData, GetOrderItemVariables>;

export function useListOrderItems(vars: ListOrderItemsVariables, options?: useDataConnectQueryOptions<ListOrderItemsData>): UseDataConnectQueryResult<ListOrderItemsData, ListOrderItemsVariables>;
export function useListOrderItems(dc: DataConnect, vars: ListOrderItemsVariables, options?: useDataConnectQueryOptions<ListOrderItemsData>): UseDataConnectQueryResult<ListOrderItemsData, ListOrderItemsVariables>;

export function useCreateCollection(options?: useDataConnectMutationOptions<CreateCollectionData, FirebaseError, CreateCollectionVariables | void>): UseDataConnectMutationResult<CreateCollectionData, CreateCollectionVariables>;
export function useCreateCollection(dc: DataConnect, options?: useDataConnectMutationOptions<CreateCollectionData, FirebaseError, CreateCollectionVariables | void>): UseDataConnectMutationResult<CreateCollectionData, CreateCollectionVariables>;

export function useUpdateCollection(options?: useDataConnectMutationOptions<UpdateCollectionData, FirebaseError, UpdateCollectionVariables>): UseDataConnectMutationResult<UpdateCollectionData, UpdateCollectionVariables>;
export function useUpdateCollection(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateCollectionData, FirebaseError, UpdateCollectionVariables>): UseDataConnectMutationResult<UpdateCollectionData, UpdateCollectionVariables>;

export function useDeleteCollection(options?: useDataConnectMutationOptions<DeleteCollectionData, FirebaseError, DeleteCollectionVariables>): UseDataConnectMutationResult<DeleteCollectionData, DeleteCollectionVariables>;
export function useDeleteCollection(dc: DataConnect, options?: useDataConnectMutationOptions<DeleteCollectionData, FirebaseError, DeleteCollectionVariables>): UseDataConnectMutationResult<DeleteCollectionData, DeleteCollectionVariables>;

export function useGetCollection(vars: GetCollectionVariables, options?: useDataConnectQueryOptions<GetCollectionData>): UseDataConnectQueryResult<GetCollectionData, GetCollectionVariables>;
export function useGetCollection(dc: DataConnect, vars: GetCollectionVariables, options?: useDataConnectQueryOptions<GetCollectionData>): UseDataConnectQueryResult<GetCollectionData, GetCollectionVariables>;

export function useListMyCollections(options?: useDataConnectQueryOptions<ListMyCollectionsData>): UseDataConnectQueryResult<ListMyCollectionsData, undefined>;
export function useListMyCollections(dc: DataConnect, options?: useDataConnectQueryOptions<ListMyCollectionsData>): UseDataConnectQueryResult<ListMyCollectionsData, undefined>;

export function useAddToCollection(options?: useDataConnectMutationOptions<AddToCollectionData, FirebaseError, AddToCollectionVariables>): UseDataConnectMutationResult<AddToCollectionData, AddToCollectionVariables>;
export function useAddToCollection(dc: DataConnect, options?: useDataConnectMutationOptions<AddToCollectionData, FirebaseError, AddToCollectionVariables>): UseDataConnectMutationResult<AddToCollectionData, AddToCollectionVariables>;

export function useRemoveFromCollection(options?: useDataConnectMutationOptions<RemoveFromCollectionData, FirebaseError, RemoveFromCollectionVariables>): UseDataConnectMutationResult<RemoveFromCollectionData, RemoveFromCollectionVariables>;
export function useRemoveFromCollection(dc: DataConnect, options?: useDataConnectMutationOptions<RemoveFromCollectionData, FirebaseError, RemoveFromCollectionVariables>): UseDataConnectMutationResult<RemoveFromCollectionData, RemoveFromCollectionVariables>;

export function useUpdateCollectionItem(options?: useDataConnectMutationOptions<UpdateCollectionItemData, FirebaseError, UpdateCollectionItemVariables>): UseDataConnectMutationResult<UpdateCollectionItemData, UpdateCollectionItemVariables>;
export function useUpdateCollectionItem(dc: DataConnect, options?: useDataConnectMutationOptions<UpdateCollectionItemData, FirebaseError, UpdateCollectionItemVariables>): UseDataConnectMutationResult<UpdateCollectionItemData, UpdateCollectionItemVariables>;

export function useGetCollectionItem(vars: GetCollectionItemVariables, options?: useDataConnectQueryOptions<GetCollectionItemData>): UseDataConnectQueryResult<GetCollectionItemData, GetCollectionItemVariables>;
export function useGetCollectionItem(dc: DataConnect, vars: GetCollectionItemVariables, options?: useDataConnectQueryOptions<GetCollectionItemData>): UseDataConnectQueryResult<GetCollectionItemData, GetCollectionItemVariables>;

export function useListCollectionItems(vars: ListCollectionItemsVariables, options?: useDataConnectQueryOptions<ListCollectionItemsData>): UseDataConnectQueryResult<ListCollectionItemsData, ListCollectionItemsVariables>;
export function useListCollectionItems(dc: DataConnect, vars: ListCollectionItemsVariables, options?: useDataConnectQueryOptions<ListCollectionItemsData>): UseDataConnectQueryResult<ListCollectionItemsData, ListCollectionItemsVariables>;
