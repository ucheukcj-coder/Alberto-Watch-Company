# Generated TypeScript README
This README will guide you through the process of using the generated JavaScript SDK package for the connector `example`. It will also provide examples on how to use your generated SDK to call your Data Connect queries and mutations.

**If you're looking for the `React README`, you can find it at [`dataconnect-generated/react/README.md`](./react/README.md)**

***NOTE:** This README is generated alongside the generated SDK. If you make changes to this file, they will be overwritten when the SDK is regenerated.*

# Table of Contents
- [**Overview**](#generated-javascript-readme)
- [**Accessing the connector**](#accessing-the-connector)
  - [*Connecting to the local Emulator*](#connecting-to-the-local-emulator)
- [**Queries**](#queries)
  - [*GetUser*](#getuser)
  - [*ListUsers*](#listusers)
  - [*GetWatch*](#getwatch)
  - [*ListWatches*](#listwatches)
  - [*GetOrder*](#getorder)
  - [*ListMyOrders*](#listmyorders)
  - [*GetOrderItem*](#getorderitem)
  - [*ListOrderItems*](#listorderitems)
  - [*GetCollection*](#getcollection)
  - [*ListMyCollections*](#listmycollections)
  - [*GetCollectionItem*](#getcollectionitem)
  - [*ListCollectionItems*](#listcollectionitems)
- [**Mutations**](#mutations)
  - [*CreateUser*](#createuser)
  - [*UpdateUser*](#updateuser)
  - [*DeleteUser*](#deleteuser)
  - [*CreateWatch*](#createwatch)
  - [*UpdateWatch*](#updatewatch)
  - [*DeleteWatch*](#deletewatch)
  - [*CreateOrder*](#createorder)
  - [*UpdateOrder*](#updateorder)
  - [*DeleteOrder*](#deleteorder)
  - [*CreateOrderItem*](#createorderitem)
  - [*UpdateOrderItem*](#updateorderitem)
  - [*DeleteOrderItem*](#deleteorderitem)
  - [*CreateCollection*](#createcollection)
  - [*UpdateCollection*](#updatecollection)
  - [*DeleteCollection*](#deletecollection)
  - [*AddToCollection*](#addtocollection)
  - [*RemoveFromCollection*](#removefromcollection)
  - [*UpdateCollectionItem*](#updatecollectionitem)

# Accessing the connector
A connector is a collection of Queries and Mutations. One SDK is generated for each connector - this SDK is generated for the connector `example`. You can find more information about connectors in the [Data Connect documentation](https://firebase.google.com/docs/data-connect#how-does).

You can use this generated SDK by importing from the package `@dataconnect/generated` as shown below. Both CommonJS and ESM imports are supported.

You can also follow the instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#set-client).

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
```

## Connecting to the local Emulator
By default, the connector will connect to the production service.

To connect to the emulator, you can use the following code.
You can also follow the emulator instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#instrument-clients).

```typescript
import { connectDataConnectEmulator, getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
connectDataConnectEmulator(dataConnect, 'localhost', 9399);
```

After it's initialized, you can call your Data Connect [queries](#queries) and [mutations](#mutations) from your generated SDK.

# Queries

There are two ways to execute a Data Connect Query using the generated Web SDK:
- Using a Query Reference function, which returns a `QueryRef`
  - The `QueryRef` can be used as an argument to `executeQuery()`, which will execute the Query and return a `QueryPromise`
- Using an action shortcut function, which returns a `QueryPromise`
  - Calling the action shortcut function will execute the Query and return a `QueryPromise`

The following is true for both the action shortcut function and the `QueryRef` function:
- The `QueryPromise` returned will resolve to the result of the Query once it has finished executing
- If the Query accepts arguments, both the action shortcut function and the `QueryRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Query
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each query. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-queries).

## GetUser
You can execute the `GetUser` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getUser(options?: ExecuteQueryOptions): QueryPromise<GetUserData, undefined>;

interface GetUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetUserData, undefined>;
}
export const getUserRef: GetUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getUser(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetUserData, undefined>;

interface GetUserRef {
  ...
  (dc: DataConnect): QueryRef<GetUserData, undefined>;
}
export const getUserRef: GetUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getUserRef:
```typescript
const name = getUserRef.operationName;
console.log(name);
```

### Variables
The `GetUser` query has no variables.
### Return Type
Recall that executing the `GetUser` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetUserData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetUserData {
  user?: {
    email: string;
    fullName: string;
    shippingAddress: string;
    phoneNumber?: string | null;
  };
}
```
### Using `GetUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getUser } from '@dataconnect/generated';


// Call the `getUser()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getUser();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getUser(dataConnect);

console.log(data.user);

// Or, you can use the `Promise` API.
getUser().then((response) => {
  const data = response.data;
  console.log(data.user);
});
```

### Using `GetUser`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getUserRef } from '@dataconnect/generated';


// Call the `getUserRef()` function to get a reference to the query.
const ref = getUserRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getUserRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.user);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.user);
});
```

## ListUsers
You can execute the `ListUsers` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listUsers(options?: ExecuteQueryOptions): QueryPromise<ListUsersData, undefined>;

interface ListUsersRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListUsersData, undefined>;
}
export const listUsersRef: ListUsersRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listUsers(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListUsersData, undefined>;

interface ListUsersRef {
  ...
  (dc: DataConnect): QueryRef<ListUsersData, undefined>;
}
export const listUsersRef: ListUsersRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listUsersRef:
```typescript
const name = listUsersRef.operationName;
console.log(name);
```

### Variables
The `ListUsers` query has no variables.
### Return Type
Recall that executing the `ListUsers` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListUsersData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListUsersData {
  users: ({
    email: string;
    fullName: string;
  })[];
}
```
### Using `ListUsers`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listUsers } from '@dataconnect/generated';


// Call the `listUsers()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listUsers();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listUsers(dataConnect);

console.log(data.users);

// Or, you can use the `Promise` API.
listUsers().then((response) => {
  const data = response.data;
  console.log(data.users);
});
```

### Using `ListUsers`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listUsersRef } from '@dataconnect/generated';


// Call the `listUsersRef()` function to get a reference to the query.
const ref = listUsersRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listUsersRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.users);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.users);
});
```

## GetWatch
You can execute the `GetWatch` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getWatch(vars: GetWatchVariables, options?: ExecuteQueryOptions): QueryPromise<GetWatchData, GetWatchVariables>;

interface GetWatchRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetWatchVariables): QueryRef<GetWatchData, GetWatchVariables>;
}
export const getWatchRef: GetWatchRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getWatch(dc: DataConnect, vars: GetWatchVariables, options?: ExecuteQueryOptions): QueryPromise<GetWatchData, GetWatchVariables>;

interface GetWatchRef {
  ...
  (dc: DataConnect, vars: GetWatchVariables): QueryRef<GetWatchData, GetWatchVariables>;
}
export const getWatchRef: GetWatchRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getWatchRef:
```typescript
const name = getWatchRef.operationName;
console.log(name);
```

### Variables
The `GetWatch` query requires an argument of type `GetWatchVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetWatchVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetWatch` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetWatchData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetWatchData {
  watch?: {
    brand: string;
    model: string;
    price: number;
    imageUrl: string;
  };
}
```
### Using `GetWatch`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getWatch, GetWatchVariables } from '@dataconnect/generated';

// The `GetWatch` query requires an argument of type `GetWatchVariables`:
const getWatchVars: GetWatchVariables = {
  id: ..., 
};

// Call the `getWatch()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getWatch(getWatchVars);
// Variables can be defined inline as well.
const { data } = await getWatch({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getWatch(dataConnect, getWatchVars);

console.log(data.watch);

// Or, you can use the `Promise` API.
getWatch(getWatchVars).then((response) => {
  const data = response.data;
  console.log(data.watch);
});
```

### Using `GetWatch`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getWatchRef, GetWatchVariables } from '@dataconnect/generated';

// The `GetWatch` query requires an argument of type `GetWatchVariables`:
const getWatchVars: GetWatchVariables = {
  id: ..., 
};

// Call the `getWatchRef()` function to get a reference to the query.
const ref = getWatchRef(getWatchVars);
// Variables can be defined inline as well.
const ref = getWatchRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getWatchRef(dataConnect, getWatchVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.watch);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.watch);
});
```

## ListWatches
You can execute the `ListWatches` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listWatches(options?: ExecuteQueryOptions): QueryPromise<ListWatchesData, undefined>;

interface ListWatchesRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListWatchesData, undefined>;
}
export const listWatchesRef: ListWatchesRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listWatches(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListWatchesData, undefined>;

interface ListWatchesRef {
  ...
  (dc: DataConnect): QueryRef<ListWatchesData, undefined>;
}
export const listWatchesRef: ListWatchesRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listWatchesRef:
```typescript
const name = listWatchesRef.operationName;
console.log(name);
```

### Variables
The `ListWatches` query has no variables.
### Return Type
Recall that executing the `ListWatches` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListWatchesData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListWatchesData {
  watches: ({
    brand: string;
    model: string;
    price: number;
  })[];
}
```
### Using `ListWatches`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listWatches } from '@dataconnect/generated';


// Call the `listWatches()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listWatches();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listWatches(dataConnect);

console.log(data.watches);

// Or, you can use the `Promise` API.
listWatches().then((response) => {
  const data = response.data;
  console.log(data.watches);
});
```

### Using `ListWatches`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listWatchesRef } from '@dataconnect/generated';


// Call the `listWatchesRef()` function to get a reference to the query.
const ref = listWatchesRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listWatchesRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.watches);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.watches);
});
```

## GetOrder
You can execute the `GetOrder` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getOrder(vars: GetOrderVariables, options?: ExecuteQueryOptions): QueryPromise<GetOrderData, GetOrderVariables>;

interface GetOrderRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetOrderVariables): QueryRef<GetOrderData, GetOrderVariables>;
}
export const getOrderRef: GetOrderRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getOrder(dc: DataConnect, vars: GetOrderVariables, options?: ExecuteQueryOptions): QueryPromise<GetOrderData, GetOrderVariables>;

interface GetOrderRef {
  ...
  (dc: DataConnect, vars: GetOrderVariables): QueryRef<GetOrderData, GetOrderVariables>;
}
export const getOrderRef: GetOrderRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getOrderRef:
```typescript
const name = getOrderRef.operationName;
console.log(name);
```

### Variables
The `GetOrder` query requires an argument of type `GetOrderVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetOrderVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetOrder` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetOrderData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetOrderData {
  order?: {
    status: string;
    totalAmount: number;
    createdAt: TimestampString;
  };
}
```
### Using `GetOrder`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getOrder, GetOrderVariables } from '@dataconnect/generated';

// The `GetOrder` query requires an argument of type `GetOrderVariables`:
const getOrderVars: GetOrderVariables = {
  id: ..., 
};

// Call the `getOrder()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getOrder(getOrderVars);
// Variables can be defined inline as well.
const { data } = await getOrder({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getOrder(dataConnect, getOrderVars);

console.log(data.order);

// Or, you can use the `Promise` API.
getOrder(getOrderVars).then((response) => {
  const data = response.data;
  console.log(data.order);
});
```

### Using `GetOrder`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getOrderRef, GetOrderVariables } from '@dataconnect/generated';

// The `GetOrder` query requires an argument of type `GetOrderVariables`:
const getOrderVars: GetOrderVariables = {
  id: ..., 
};

// Call the `getOrderRef()` function to get a reference to the query.
const ref = getOrderRef(getOrderVars);
// Variables can be defined inline as well.
const ref = getOrderRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getOrderRef(dataConnect, getOrderVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.order);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.order);
});
```

## ListMyOrders
You can execute the `ListMyOrders` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listMyOrders(options?: ExecuteQueryOptions): QueryPromise<ListMyOrdersData, undefined>;

interface ListMyOrdersRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListMyOrdersData, undefined>;
}
export const listMyOrdersRef: ListMyOrdersRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listMyOrders(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListMyOrdersData, undefined>;

interface ListMyOrdersRef {
  ...
  (dc: DataConnect): QueryRef<ListMyOrdersData, undefined>;
}
export const listMyOrdersRef: ListMyOrdersRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listMyOrdersRef:
```typescript
const name = listMyOrdersRef.operationName;
console.log(name);
```

### Variables
The `ListMyOrders` query has no variables.
### Return Type
Recall that executing the `ListMyOrders` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListMyOrdersData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListMyOrdersData {
  orders: ({
    status: string;
    totalAmount: number;
  })[];
}
```
### Using `ListMyOrders`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listMyOrders } from '@dataconnect/generated';


// Call the `listMyOrders()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listMyOrders();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listMyOrders(dataConnect);

console.log(data.orders);

// Or, you can use the `Promise` API.
listMyOrders().then((response) => {
  const data = response.data;
  console.log(data.orders);
});
```

### Using `ListMyOrders`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listMyOrdersRef } from '@dataconnect/generated';


// Call the `listMyOrdersRef()` function to get a reference to the query.
const ref = listMyOrdersRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listMyOrdersRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.orders);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.orders);
});
```

## GetOrderItem
You can execute the `GetOrderItem` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getOrderItem(vars: GetOrderItemVariables, options?: ExecuteQueryOptions): QueryPromise<GetOrderItemData, GetOrderItemVariables>;

interface GetOrderItemRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetOrderItemVariables): QueryRef<GetOrderItemData, GetOrderItemVariables>;
}
export const getOrderItemRef: GetOrderItemRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getOrderItem(dc: DataConnect, vars: GetOrderItemVariables, options?: ExecuteQueryOptions): QueryPromise<GetOrderItemData, GetOrderItemVariables>;

interface GetOrderItemRef {
  ...
  (dc: DataConnect, vars: GetOrderItemVariables): QueryRef<GetOrderItemData, GetOrderItemVariables>;
}
export const getOrderItemRef: GetOrderItemRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getOrderItemRef:
```typescript
const name = getOrderItemRef.operationName;
console.log(name);
```

### Variables
The `GetOrderItem` query requires an argument of type `GetOrderItemVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetOrderItemVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetOrderItem` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetOrderItemData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetOrderItemData {
  orderItem?: {
    priceAtPurchase: number;
    watch: {
      model: string;
    };
  };
}
```
### Using `GetOrderItem`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getOrderItem, GetOrderItemVariables } from '@dataconnect/generated';

// The `GetOrderItem` query requires an argument of type `GetOrderItemVariables`:
const getOrderItemVars: GetOrderItemVariables = {
  id: ..., 
};

// Call the `getOrderItem()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getOrderItem(getOrderItemVars);
// Variables can be defined inline as well.
const { data } = await getOrderItem({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getOrderItem(dataConnect, getOrderItemVars);

console.log(data.orderItem);

// Or, you can use the `Promise` API.
getOrderItem(getOrderItemVars).then((response) => {
  const data = response.data;
  console.log(data.orderItem);
});
```

### Using `GetOrderItem`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getOrderItemRef, GetOrderItemVariables } from '@dataconnect/generated';

// The `GetOrderItem` query requires an argument of type `GetOrderItemVariables`:
const getOrderItemVars: GetOrderItemVariables = {
  id: ..., 
};

// Call the `getOrderItemRef()` function to get a reference to the query.
const ref = getOrderItemRef(getOrderItemVars);
// Variables can be defined inline as well.
const ref = getOrderItemRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getOrderItemRef(dataConnect, getOrderItemVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.orderItem);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.orderItem);
});
```

## ListOrderItems
You can execute the `ListOrderItems` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listOrderItems(vars: ListOrderItemsVariables, options?: ExecuteQueryOptions): QueryPromise<ListOrderItemsData, ListOrderItemsVariables>;

interface ListOrderItemsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListOrderItemsVariables): QueryRef<ListOrderItemsData, ListOrderItemsVariables>;
}
export const listOrderItemsRef: ListOrderItemsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listOrderItems(dc: DataConnect, vars: ListOrderItemsVariables, options?: ExecuteQueryOptions): QueryPromise<ListOrderItemsData, ListOrderItemsVariables>;

interface ListOrderItemsRef {
  ...
  (dc: DataConnect, vars: ListOrderItemsVariables): QueryRef<ListOrderItemsData, ListOrderItemsVariables>;
}
export const listOrderItemsRef: ListOrderItemsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listOrderItemsRef:
```typescript
const name = listOrderItemsRef.operationName;
console.log(name);
```

### Variables
The `ListOrderItems` query requires an argument of type `ListOrderItemsVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListOrderItemsVariables {
  orderId: UUIDString;
}
```
### Return Type
Recall that executing the `ListOrderItems` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListOrderItemsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListOrderItemsData {
  orderItems: ({
    priceAtPurchase: number;
    watch: {
      brand: string;
      model: string;
    };
  })[];
}
```
### Using `ListOrderItems`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listOrderItems, ListOrderItemsVariables } from '@dataconnect/generated';

// The `ListOrderItems` query requires an argument of type `ListOrderItemsVariables`:
const listOrderItemsVars: ListOrderItemsVariables = {
  orderId: ..., 
};

// Call the `listOrderItems()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listOrderItems(listOrderItemsVars);
// Variables can be defined inline as well.
const { data } = await listOrderItems({ orderId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listOrderItems(dataConnect, listOrderItemsVars);

console.log(data.orderItems);

// Or, you can use the `Promise` API.
listOrderItems(listOrderItemsVars).then((response) => {
  const data = response.data;
  console.log(data.orderItems);
});
```

### Using `ListOrderItems`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listOrderItemsRef, ListOrderItemsVariables } from '@dataconnect/generated';

// The `ListOrderItems` query requires an argument of type `ListOrderItemsVariables`:
const listOrderItemsVars: ListOrderItemsVariables = {
  orderId: ..., 
};

// Call the `listOrderItemsRef()` function to get a reference to the query.
const ref = listOrderItemsRef(listOrderItemsVars);
// Variables can be defined inline as well.
const ref = listOrderItemsRef({ orderId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listOrderItemsRef(dataConnect, listOrderItemsVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.orderItems);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.orderItems);
});
```

## GetCollection
You can execute the `GetCollection` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getCollection(vars: GetCollectionVariables, options?: ExecuteQueryOptions): QueryPromise<GetCollectionData, GetCollectionVariables>;

interface GetCollectionRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetCollectionVariables): QueryRef<GetCollectionData, GetCollectionVariables>;
}
export const getCollectionRef: GetCollectionRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getCollection(dc: DataConnect, vars: GetCollectionVariables, options?: ExecuteQueryOptions): QueryPromise<GetCollectionData, GetCollectionVariables>;

interface GetCollectionRef {
  ...
  (dc: DataConnect, vars: GetCollectionVariables): QueryRef<GetCollectionData, GetCollectionVariables>;
}
export const getCollectionRef: GetCollectionRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getCollectionRef:
```typescript
const name = getCollectionRef.operationName;
console.log(name);
```

### Variables
The `GetCollection` query requires an argument of type `GetCollectionVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetCollectionVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetCollection` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetCollectionData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetCollectionData {
  watchCollection?: {
    name?: string | null;
    description?: string | null;
  };
}
```
### Using `GetCollection`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getCollection, GetCollectionVariables } from '@dataconnect/generated';

// The `GetCollection` query requires an argument of type `GetCollectionVariables`:
const getCollectionVars: GetCollectionVariables = {
  id: ..., 
};

// Call the `getCollection()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getCollection(getCollectionVars);
// Variables can be defined inline as well.
const { data } = await getCollection({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getCollection(dataConnect, getCollectionVars);

console.log(data.watchCollection);

// Or, you can use the `Promise` API.
getCollection(getCollectionVars).then((response) => {
  const data = response.data;
  console.log(data.watchCollection);
});
```

### Using `GetCollection`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getCollectionRef, GetCollectionVariables } from '@dataconnect/generated';

// The `GetCollection` query requires an argument of type `GetCollectionVariables`:
const getCollectionVars: GetCollectionVariables = {
  id: ..., 
};

// Call the `getCollectionRef()` function to get a reference to the query.
const ref = getCollectionRef(getCollectionVars);
// Variables can be defined inline as well.
const ref = getCollectionRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getCollectionRef(dataConnect, getCollectionVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.watchCollection);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.watchCollection);
});
```

## ListMyCollections
You can execute the `ListMyCollections` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listMyCollections(options?: ExecuteQueryOptions): QueryPromise<ListMyCollectionsData, undefined>;

interface ListMyCollectionsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListMyCollectionsData, undefined>;
}
export const listMyCollectionsRef: ListMyCollectionsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listMyCollections(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListMyCollectionsData, undefined>;

interface ListMyCollectionsRef {
  ...
  (dc: DataConnect): QueryRef<ListMyCollectionsData, undefined>;
}
export const listMyCollectionsRef: ListMyCollectionsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listMyCollectionsRef:
```typescript
const name = listMyCollectionsRef.operationName;
console.log(name);
```

### Variables
The `ListMyCollections` query has no variables.
### Return Type
Recall that executing the `ListMyCollections` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListMyCollectionsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListMyCollectionsData {
  watchCollections: ({
    name?: string | null;
  })[];
}
```
### Using `ListMyCollections`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listMyCollections } from '@dataconnect/generated';


// Call the `listMyCollections()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listMyCollections();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listMyCollections(dataConnect);

console.log(data.watchCollections);

// Or, you can use the `Promise` API.
listMyCollections().then((response) => {
  const data = response.data;
  console.log(data.watchCollections);
});
```

### Using `ListMyCollections`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listMyCollectionsRef } from '@dataconnect/generated';


// Call the `listMyCollectionsRef()` function to get a reference to the query.
const ref = listMyCollectionsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listMyCollectionsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.watchCollections);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.watchCollections);
});
```

## GetCollectionItem
You can execute the `GetCollectionItem` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getCollectionItem(vars: GetCollectionItemVariables, options?: ExecuteQueryOptions): QueryPromise<GetCollectionItemData, GetCollectionItemVariables>;

interface GetCollectionItemRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetCollectionItemVariables): QueryRef<GetCollectionItemData, GetCollectionItemVariables>;
}
export const getCollectionItemRef: GetCollectionItemRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getCollectionItem(dc: DataConnect, vars: GetCollectionItemVariables, options?: ExecuteQueryOptions): QueryPromise<GetCollectionItemData, GetCollectionItemVariables>;

interface GetCollectionItemRef {
  ...
  (dc: DataConnect, vars: GetCollectionItemVariables): QueryRef<GetCollectionItemData, GetCollectionItemVariables>;
}
export const getCollectionItemRef: GetCollectionItemRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getCollectionItemRef:
```typescript
const name = getCollectionItemRef.operationName;
console.log(name);
```

### Variables
The `GetCollectionItem` query requires an argument of type `GetCollectionItemVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetCollectionItemVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetCollectionItem` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetCollectionItemData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetCollectionItemData {
  collectionItem?: {
    addedAt?: TimestampString | null;
    watch: {
      model: string;
    };
  };
}
```
### Using `GetCollectionItem`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getCollectionItem, GetCollectionItemVariables } from '@dataconnect/generated';

// The `GetCollectionItem` query requires an argument of type `GetCollectionItemVariables`:
const getCollectionItemVars: GetCollectionItemVariables = {
  id: ..., 
};

// Call the `getCollectionItem()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getCollectionItem(getCollectionItemVars);
// Variables can be defined inline as well.
const { data } = await getCollectionItem({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getCollectionItem(dataConnect, getCollectionItemVars);

console.log(data.collectionItem);

// Or, you can use the `Promise` API.
getCollectionItem(getCollectionItemVars).then((response) => {
  const data = response.data;
  console.log(data.collectionItem);
});
```

### Using `GetCollectionItem`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getCollectionItemRef, GetCollectionItemVariables } from '@dataconnect/generated';

// The `GetCollectionItem` query requires an argument of type `GetCollectionItemVariables`:
const getCollectionItemVars: GetCollectionItemVariables = {
  id: ..., 
};

// Call the `getCollectionItemRef()` function to get a reference to the query.
const ref = getCollectionItemRef(getCollectionItemVars);
// Variables can be defined inline as well.
const ref = getCollectionItemRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getCollectionItemRef(dataConnect, getCollectionItemVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.collectionItem);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.collectionItem);
});
```

## ListCollectionItems
You can execute the `ListCollectionItems` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listCollectionItems(vars: ListCollectionItemsVariables, options?: ExecuteQueryOptions): QueryPromise<ListCollectionItemsData, ListCollectionItemsVariables>;

interface ListCollectionItemsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListCollectionItemsVariables): QueryRef<ListCollectionItemsData, ListCollectionItemsVariables>;
}
export const listCollectionItemsRef: ListCollectionItemsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listCollectionItems(dc: DataConnect, vars: ListCollectionItemsVariables, options?: ExecuteQueryOptions): QueryPromise<ListCollectionItemsData, ListCollectionItemsVariables>;

interface ListCollectionItemsRef {
  ...
  (dc: DataConnect, vars: ListCollectionItemsVariables): QueryRef<ListCollectionItemsData, ListCollectionItemsVariables>;
}
export const listCollectionItemsRef: ListCollectionItemsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listCollectionItemsRef:
```typescript
const name = listCollectionItemsRef.operationName;
console.log(name);
```

### Variables
The `ListCollectionItems` query requires an argument of type `ListCollectionItemsVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListCollectionItemsVariables {
  collectionId: UUIDString;
}
```
### Return Type
Recall that executing the `ListCollectionItems` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListCollectionItemsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListCollectionItemsData {
  collectionItems: ({
    watch: {
      brand: string;
      model: string;
    };
  })[];
}
```
### Using `ListCollectionItems`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listCollectionItems, ListCollectionItemsVariables } from '@dataconnect/generated';

// The `ListCollectionItems` query requires an argument of type `ListCollectionItemsVariables`:
const listCollectionItemsVars: ListCollectionItemsVariables = {
  collectionId: ..., 
};

// Call the `listCollectionItems()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listCollectionItems(listCollectionItemsVars);
// Variables can be defined inline as well.
const { data } = await listCollectionItems({ collectionId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listCollectionItems(dataConnect, listCollectionItemsVars);

console.log(data.collectionItems);

// Or, you can use the `Promise` API.
listCollectionItems(listCollectionItemsVars).then((response) => {
  const data = response.data;
  console.log(data.collectionItems);
});
```

### Using `ListCollectionItems`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listCollectionItemsRef, ListCollectionItemsVariables } from '@dataconnect/generated';

// The `ListCollectionItems` query requires an argument of type `ListCollectionItemsVariables`:
const listCollectionItemsVars: ListCollectionItemsVariables = {
  collectionId: ..., 
};

// Call the `listCollectionItemsRef()` function to get a reference to the query.
const ref = listCollectionItemsRef(listCollectionItemsVars);
// Variables can be defined inline as well.
const ref = listCollectionItemsRef({ collectionId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listCollectionItemsRef(dataConnect, listCollectionItemsVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.collectionItems);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.collectionItems);
});
```

# Mutations

There are two ways to execute a Data Connect Mutation using the generated Web SDK:
- Using a Mutation Reference function, which returns a `MutationRef`
  - The `MutationRef` can be used as an argument to `executeMutation()`, which will execute the Mutation and return a `MutationPromise`
- Using an action shortcut function, which returns a `MutationPromise`
  - Calling the action shortcut function will execute the Mutation and return a `MutationPromise`

The following is true for both the action shortcut function and the `MutationRef` function:
- The `MutationPromise` returned will resolve to the result of the Mutation once it has finished executing
- If the Mutation accepts arguments, both the action shortcut function and the `MutationRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Mutation
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each mutation. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-mutations).

## CreateUser
You can execute the `CreateUser` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createUser(vars: CreateUserVariables): MutationPromise<CreateUserData, CreateUserVariables>;

interface CreateUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateUserVariables): MutationRef<CreateUserData, CreateUserVariables>;
}
export const createUserRef: CreateUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createUser(dc: DataConnect, vars: CreateUserVariables): MutationPromise<CreateUserData, CreateUserVariables>;

interface CreateUserRef {
  ...
  (dc: DataConnect, vars: CreateUserVariables): MutationRef<CreateUserData, CreateUserVariables>;
}
export const createUserRef: CreateUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createUserRef:
```typescript
const name = createUserRef.operationName;
console.log(name);
```

### Variables
The `CreateUser` mutation requires an argument of type `CreateUserVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateUserVariables {
  email: string;
  fullName: string;
  shippingAddress: string;
  phoneNumber?: string | null;
}
```
### Return Type
Recall that executing the `CreateUser` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateUserData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateUserData {
  user_insert: User_Key;
}
```
### Using `CreateUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createUser, CreateUserVariables } from '@dataconnect/generated';

// The `CreateUser` mutation requires an argument of type `CreateUserVariables`:
const createUserVars: CreateUserVariables = {
  email: ..., 
  fullName: ..., 
  shippingAddress: ..., 
  phoneNumber: ..., // optional
};

// Call the `createUser()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createUser(createUserVars);
// Variables can be defined inline as well.
const { data } = await createUser({ email: ..., fullName: ..., shippingAddress: ..., phoneNumber: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createUser(dataConnect, createUserVars);

console.log(data.user_insert);

// Or, you can use the `Promise` API.
createUser(createUserVars).then((response) => {
  const data = response.data;
  console.log(data.user_insert);
});
```

### Using `CreateUser`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createUserRef, CreateUserVariables } from '@dataconnect/generated';

// The `CreateUser` mutation requires an argument of type `CreateUserVariables`:
const createUserVars: CreateUserVariables = {
  email: ..., 
  fullName: ..., 
  shippingAddress: ..., 
  phoneNumber: ..., // optional
};

// Call the `createUserRef()` function to get a reference to the mutation.
const ref = createUserRef(createUserVars);
// Variables can be defined inline as well.
const ref = createUserRef({ email: ..., fullName: ..., shippingAddress: ..., phoneNumber: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createUserRef(dataConnect, createUserVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.user_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.user_insert);
});
```

## UpdateUser
You can execute the `UpdateUser` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateUser(vars?: UpdateUserVariables): MutationPromise<UpdateUserData, UpdateUserVariables>;

interface UpdateUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars?: UpdateUserVariables): MutationRef<UpdateUserData, UpdateUserVariables>;
}
export const updateUserRef: UpdateUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateUser(dc: DataConnect, vars?: UpdateUserVariables): MutationPromise<UpdateUserData, UpdateUserVariables>;

interface UpdateUserRef {
  ...
  (dc: DataConnect, vars?: UpdateUserVariables): MutationRef<UpdateUserData, UpdateUserVariables>;
}
export const updateUserRef: UpdateUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateUserRef:
```typescript
const name = updateUserRef.operationName;
console.log(name);
```

### Variables
The `UpdateUser` mutation has an optional argument of type `UpdateUserVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateUserVariables {
  fullName?: string | null;
  shippingAddress?: string | null;
  phoneNumber?: string | null;
}
```
### Return Type
Recall that executing the `UpdateUser` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateUserData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateUserData {
  user_update?: User_Key | null;
}
```
### Using `UpdateUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateUser, UpdateUserVariables } from '@dataconnect/generated';

// The `UpdateUser` mutation has an optional argument of type `UpdateUserVariables`:
const updateUserVars: UpdateUserVariables = {
  fullName: ..., // optional
  shippingAddress: ..., // optional
  phoneNumber: ..., // optional
};

// Call the `updateUser()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateUser(updateUserVars);
// Variables can be defined inline as well.
const { data } = await updateUser({ fullName: ..., shippingAddress: ..., phoneNumber: ..., });
// Since all variables are optional for this mutation, you can omit the `UpdateUserVariables` argument.
const { data } = await updateUser();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateUser(dataConnect, updateUserVars);

console.log(data.user_update);

// Or, you can use the `Promise` API.
updateUser(updateUserVars).then((response) => {
  const data = response.data;
  console.log(data.user_update);
});
```

### Using `UpdateUser`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateUserRef, UpdateUserVariables } from '@dataconnect/generated';

// The `UpdateUser` mutation has an optional argument of type `UpdateUserVariables`:
const updateUserVars: UpdateUserVariables = {
  fullName: ..., // optional
  shippingAddress: ..., // optional
  phoneNumber: ..., // optional
};

// Call the `updateUserRef()` function to get a reference to the mutation.
const ref = updateUserRef(updateUserVars);
// Variables can be defined inline as well.
const ref = updateUserRef({ fullName: ..., shippingAddress: ..., phoneNumber: ..., });
// Since all variables are optional for this mutation, you can omit the `UpdateUserVariables` argument.
const ref = updateUserRef();

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateUserRef(dataConnect, updateUserVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.user_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.user_update);
});
```

## DeleteUser
You can execute the `DeleteUser` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteUser(): MutationPromise<DeleteUserData, undefined>;

interface DeleteUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<DeleteUserData, undefined>;
}
export const deleteUserRef: DeleteUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteUser(dc: DataConnect): MutationPromise<DeleteUserData, undefined>;

interface DeleteUserRef {
  ...
  (dc: DataConnect): MutationRef<DeleteUserData, undefined>;
}
export const deleteUserRef: DeleteUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteUserRef:
```typescript
const name = deleteUserRef.operationName;
console.log(name);
```

### Variables
The `DeleteUser` mutation has no variables.
### Return Type
Recall that executing the `DeleteUser` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteUserData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteUserData {
  user_delete?: User_Key | null;
}
```
### Using `DeleteUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteUser } from '@dataconnect/generated';


// Call the `deleteUser()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteUser();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteUser(dataConnect);

console.log(data.user_delete);

// Or, you can use the `Promise` API.
deleteUser().then((response) => {
  const data = response.data;
  console.log(data.user_delete);
});
```

### Using `DeleteUser`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteUserRef } from '@dataconnect/generated';


// Call the `deleteUserRef()` function to get a reference to the mutation.
const ref = deleteUserRef();

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteUserRef(dataConnect);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.user_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.user_delete);
});
```

## CreateWatch
You can execute the `CreateWatch` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createWatch(vars: CreateWatchVariables): MutationPromise<CreateWatchData, CreateWatchVariables>;

interface CreateWatchRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateWatchVariables): MutationRef<CreateWatchData, CreateWatchVariables>;
}
export const createWatchRef: CreateWatchRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createWatch(dc: DataConnect, vars: CreateWatchVariables): MutationPromise<CreateWatchData, CreateWatchVariables>;

interface CreateWatchRef {
  ...
  (dc: DataConnect, vars: CreateWatchVariables): MutationRef<CreateWatchData, CreateWatchVariables>;
}
export const createWatchRef: CreateWatchRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createWatchRef:
```typescript
const name = createWatchRef.operationName;
console.log(name);
```

### Variables
The `CreateWatch` mutation requires an argument of type `CreateWatchVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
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
```
### Return Type
Recall that executing the `CreateWatch` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateWatchData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateWatchData {
  watch_insert: Watch_Key;
}
```
### Using `CreateWatch`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createWatch, CreateWatchVariables } from '@dataconnect/generated';

// The `CreateWatch` mutation requires an argument of type `CreateWatchVariables`:
const createWatchVars: CreateWatchVariables = {
  brand: ..., 
  model: ..., 
  price: ..., 
  condition: ..., 
  movementType: ..., 
  imageUrl: ..., 
  caseMaterial: ..., // optional
  complication: ..., // optional
  manufacturingYear: ..., // optional
};

// Call the `createWatch()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createWatch(createWatchVars);
// Variables can be defined inline as well.
const { data } = await createWatch({ brand: ..., model: ..., price: ..., condition: ..., movementType: ..., imageUrl: ..., caseMaterial: ..., complication: ..., manufacturingYear: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createWatch(dataConnect, createWatchVars);

console.log(data.watch_insert);

// Or, you can use the `Promise` API.
createWatch(createWatchVars).then((response) => {
  const data = response.data;
  console.log(data.watch_insert);
});
```

### Using `CreateWatch`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createWatchRef, CreateWatchVariables } from '@dataconnect/generated';

// The `CreateWatch` mutation requires an argument of type `CreateWatchVariables`:
const createWatchVars: CreateWatchVariables = {
  brand: ..., 
  model: ..., 
  price: ..., 
  condition: ..., 
  movementType: ..., 
  imageUrl: ..., 
  caseMaterial: ..., // optional
  complication: ..., // optional
  manufacturingYear: ..., // optional
};

// Call the `createWatchRef()` function to get a reference to the mutation.
const ref = createWatchRef(createWatchVars);
// Variables can be defined inline as well.
const ref = createWatchRef({ brand: ..., model: ..., price: ..., condition: ..., movementType: ..., imageUrl: ..., caseMaterial: ..., complication: ..., manufacturingYear: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createWatchRef(dataConnect, createWatchVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.watch_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.watch_insert);
});
```

## UpdateWatch
You can execute the `UpdateWatch` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateWatch(vars: UpdateWatchVariables): MutationPromise<UpdateWatchData, UpdateWatchVariables>;

interface UpdateWatchRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateWatchVariables): MutationRef<UpdateWatchData, UpdateWatchVariables>;
}
export const updateWatchRef: UpdateWatchRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateWatch(dc: DataConnect, vars: UpdateWatchVariables): MutationPromise<UpdateWatchData, UpdateWatchVariables>;

interface UpdateWatchRef {
  ...
  (dc: DataConnect, vars: UpdateWatchVariables): MutationRef<UpdateWatchData, UpdateWatchVariables>;
}
export const updateWatchRef: UpdateWatchRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateWatchRef:
```typescript
const name = updateWatchRef.operationName;
console.log(name);
```

### Variables
The `UpdateWatch` mutation requires an argument of type `UpdateWatchVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateWatchVariables {
  id: UUIDString;
  price?: number | null;
}
```
### Return Type
Recall that executing the `UpdateWatch` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateWatchData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateWatchData {
  watch_update?: Watch_Key | null;
}
```
### Using `UpdateWatch`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateWatch, UpdateWatchVariables } from '@dataconnect/generated';

// The `UpdateWatch` mutation requires an argument of type `UpdateWatchVariables`:
const updateWatchVars: UpdateWatchVariables = {
  id: ..., 
  price: ..., // optional
};

// Call the `updateWatch()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateWatch(updateWatchVars);
// Variables can be defined inline as well.
const { data } = await updateWatch({ id: ..., price: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateWatch(dataConnect, updateWatchVars);

console.log(data.watch_update);

// Or, you can use the `Promise` API.
updateWatch(updateWatchVars).then((response) => {
  const data = response.data;
  console.log(data.watch_update);
});
```

### Using `UpdateWatch`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateWatchRef, UpdateWatchVariables } from '@dataconnect/generated';

// The `UpdateWatch` mutation requires an argument of type `UpdateWatchVariables`:
const updateWatchVars: UpdateWatchVariables = {
  id: ..., 
  price: ..., // optional
};

// Call the `updateWatchRef()` function to get a reference to the mutation.
const ref = updateWatchRef(updateWatchVars);
// Variables can be defined inline as well.
const ref = updateWatchRef({ id: ..., price: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateWatchRef(dataConnect, updateWatchVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.watch_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.watch_update);
});
```

## DeleteWatch
You can execute the `DeleteWatch` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteWatch(vars: DeleteWatchVariables): MutationPromise<DeleteWatchData, DeleteWatchVariables>;

interface DeleteWatchRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteWatchVariables): MutationRef<DeleteWatchData, DeleteWatchVariables>;
}
export const deleteWatchRef: DeleteWatchRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteWatch(dc: DataConnect, vars: DeleteWatchVariables): MutationPromise<DeleteWatchData, DeleteWatchVariables>;

interface DeleteWatchRef {
  ...
  (dc: DataConnect, vars: DeleteWatchVariables): MutationRef<DeleteWatchData, DeleteWatchVariables>;
}
export const deleteWatchRef: DeleteWatchRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteWatchRef:
```typescript
const name = deleteWatchRef.operationName;
console.log(name);
```

### Variables
The `DeleteWatch` mutation requires an argument of type `DeleteWatchVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteWatchVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteWatch` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteWatchData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteWatchData {
  watch_delete?: Watch_Key | null;
}
```
### Using `DeleteWatch`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteWatch, DeleteWatchVariables } from '@dataconnect/generated';

// The `DeleteWatch` mutation requires an argument of type `DeleteWatchVariables`:
const deleteWatchVars: DeleteWatchVariables = {
  id: ..., 
};

// Call the `deleteWatch()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteWatch(deleteWatchVars);
// Variables can be defined inline as well.
const { data } = await deleteWatch({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteWatch(dataConnect, deleteWatchVars);

console.log(data.watch_delete);

// Or, you can use the `Promise` API.
deleteWatch(deleteWatchVars).then((response) => {
  const data = response.data;
  console.log(data.watch_delete);
});
```

### Using `DeleteWatch`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteWatchRef, DeleteWatchVariables } from '@dataconnect/generated';

// The `DeleteWatch` mutation requires an argument of type `DeleteWatchVariables`:
const deleteWatchVars: DeleteWatchVariables = {
  id: ..., 
};

// Call the `deleteWatchRef()` function to get a reference to the mutation.
const ref = deleteWatchRef(deleteWatchVars);
// Variables can be defined inline as well.
const ref = deleteWatchRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteWatchRef(dataConnect, deleteWatchVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.watch_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.watch_delete);
});
```

## CreateOrder
You can execute the `CreateOrder` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createOrder(vars: CreateOrderVariables): MutationPromise<CreateOrderData, CreateOrderVariables>;

interface CreateOrderRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateOrderVariables): MutationRef<CreateOrderData, CreateOrderVariables>;
}
export const createOrderRef: CreateOrderRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createOrder(dc: DataConnect, vars: CreateOrderVariables): MutationPromise<CreateOrderData, CreateOrderVariables>;

interface CreateOrderRef {
  ...
  (dc: DataConnect, vars: CreateOrderVariables): MutationRef<CreateOrderData, CreateOrderVariables>;
}
export const createOrderRef: CreateOrderRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createOrderRef:
```typescript
const name = createOrderRef.operationName;
console.log(name);
```

### Variables
The `CreateOrder` mutation requires an argument of type `CreateOrderVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateOrderVariables {
  status: string;
  totalAmount: number;
}
```
### Return Type
Recall that executing the `CreateOrder` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateOrderData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateOrderData {
  order_insert: Order_Key;
}
```
### Using `CreateOrder`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createOrder, CreateOrderVariables } from '@dataconnect/generated';

// The `CreateOrder` mutation requires an argument of type `CreateOrderVariables`:
const createOrderVars: CreateOrderVariables = {
  status: ..., 
  totalAmount: ..., 
};

// Call the `createOrder()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createOrder(createOrderVars);
// Variables can be defined inline as well.
const { data } = await createOrder({ status: ..., totalAmount: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createOrder(dataConnect, createOrderVars);

console.log(data.order_insert);

// Or, you can use the `Promise` API.
createOrder(createOrderVars).then((response) => {
  const data = response.data;
  console.log(data.order_insert);
});
```

### Using `CreateOrder`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createOrderRef, CreateOrderVariables } from '@dataconnect/generated';

// The `CreateOrder` mutation requires an argument of type `CreateOrderVariables`:
const createOrderVars: CreateOrderVariables = {
  status: ..., 
  totalAmount: ..., 
};

// Call the `createOrderRef()` function to get a reference to the mutation.
const ref = createOrderRef(createOrderVars);
// Variables can be defined inline as well.
const ref = createOrderRef({ status: ..., totalAmount: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createOrderRef(dataConnect, createOrderVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.order_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.order_insert);
});
```

## UpdateOrder
You can execute the `UpdateOrder` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateOrder(vars: UpdateOrderVariables): MutationPromise<UpdateOrderData, UpdateOrderVariables>;

interface UpdateOrderRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateOrderVariables): MutationRef<UpdateOrderData, UpdateOrderVariables>;
}
export const updateOrderRef: UpdateOrderRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateOrder(dc: DataConnect, vars: UpdateOrderVariables): MutationPromise<UpdateOrderData, UpdateOrderVariables>;

interface UpdateOrderRef {
  ...
  (dc: DataConnect, vars: UpdateOrderVariables): MutationRef<UpdateOrderData, UpdateOrderVariables>;
}
export const updateOrderRef: UpdateOrderRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateOrderRef:
```typescript
const name = updateOrderRef.operationName;
console.log(name);
```

### Variables
The `UpdateOrder` mutation requires an argument of type `UpdateOrderVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateOrderVariables {
  id: UUIDString;
  status?: string | null;
}
```
### Return Type
Recall that executing the `UpdateOrder` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateOrderData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateOrderData {
  order_update?: Order_Key | null;
}
```
### Using `UpdateOrder`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateOrder, UpdateOrderVariables } from '@dataconnect/generated';

// The `UpdateOrder` mutation requires an argument of type `UpdateOrderVariables`:
const updateOrderVars: UpdateOrderVariables = {
  id: ..., 
  status: ..., // optional
};

// Call the `updateOrder()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateOrder(updateOrderVars);
// Variables can be defined inline as well.
const { data } = await updateOrder({ id: ..., status: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateOrder(dataConnect, updateOrderVars);

console.log(data.order_update);

// Or, you can use the `Promise` API.
updateOrder(updateOrderVars).then((response) => {
  const data = response.data;
  console.log(data.order_update);
});
```

### Using `UpdateOrder`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateOrderRef, UpdateOrderVariables } from '@dataconnect/generated';

// The `UpdateOrder` mutation requires an argument of type `UpdateOrderVariables`:
const updateOrderVars: UpdateOrderVariables = {
  id: ..., 
  status: ..., // optional
};

// Call the `updateOrderRef()` function to get a reference to the mutation.
const ref = updateOrderRef(updateOrderVars);
// Variables can be defined inline as well.
const ref = updateOrderRef({ id: ..., status: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateOrderRef(dataConnect, updateOrderVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.order_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.order_update);
});
```

## DeleteOrder
You can execute the `DeleteOrder` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteOrder(vars: DeleteOrderVariables): MutationPromise<DeleteOrderData, DeleteOrderVariables>;

interface DeleteOrderRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteOrderVariables): MutationRef<DeleteOrderData, DeleteOrderVariables>;
}
export const deleteOrderRef: DeleteOrderRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteOrder(dc: DataConnect, vars: DeleteOrderVariables): MutationPromise<DeleteOrderData, DeleteOrderVariables>;

interface DeleteOrderRef {
  ...
  (dc: DataConnect, vars: DeleteOrderVariables): MutationRef<DeleteOrderData, DeleteOrderVariables>;
}
export const deleteOrderRef: DeleteOrderRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteOrderRef:
```typescript
const name = deleteOrderRef.operationName;
console.log(name);
```

### Variables
The `DeleteOrder` mutation requires an argument of type `DeleteOrderVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteOrderVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteOrder` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteOrderData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteOrderData {
  order_delete?: Order_Key | null;
}
```
### Using `DeleteOrder`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteOrder, DeleteOrderVariables } from '@dataconnect/generated';

// The `DeleteOrder` mutation requires an argument of type `DeleteOrderVariables`:
const deleteOrderVars: DeleteOrderVariables = {
  id: ..., 
};

// Call the `deleteOrder()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteOrder(deleteOrderVars);
// Variables can be defined inline as well.
const { data } = await deleteOrder({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteOrder(dataConnect, deleteOrderVars);

console.log(data.order_delete);

// Or, you can use the `Promise` API.
deleteOrder(deleteOrderVars).then((response) => {
  const data = response.data;
  console.log(data.order_delete);
});
```

### Using `DeleteOrder`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteOrderRef, DeleteOrderVariables } from '@dataconnect/generated';

// The `DeleteOrder` mutation requires an argument of type `DeleteOrderVariables`:
const deleteOrderVars: DeleteOrderVariables = {
  id: ..., 
};

// Call the `deleteOrderRef()` function to get a reference to the mutation.
const ref = deleteOrderRef(deleteOrderVars);
// Variables can be defined inline as well.
const ref = deleteOrderRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteOrderRef(dataConnect, deleteOrderVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.order_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.order_delete);
});
```

## CreateOrderItem
You can execute the `CreateOrderItem` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createOrderItem(vars: CreateOrderItemVariables): MutationPromise<CreateOrderItemData, CreateOrderItemVariables>;

interface CreateOrderItemRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateOrderItemVariables): MutationRef<CreateOrderItemData, CreateOrderItemVariables>;
}
export const createOrderItemRef: CreateOrderItemRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createOrderItem(dc: DataConnect, vars: CreateOrderItemVariables): MutationPromise<CreateOrderItemData, CreateOrderItemVariables>;

interface CreateOrderItemRef {
  ...
  (dc: DataConnect, vars: CreateOrderItemVariables): MutationRef<CreateOrderItemData, CreateOrderItemVariables>;
}
export const createOrderItemRef: CreateOrderItemRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createOrderItemRef:
```typescript
const name = createOrderItemRef.operationName;
console.log(name);
```

### Variables
The `CreateOrderItem` mutation requires an argument of type `CreateOrderItemVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateOrderItemVariables {
  orderId: UUIDString;
  watchId: UUIDString;
  priceAtPurchase: number;
}
```
### Return Type
Recall that executing the `CreateOrderItem` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateOrderItemData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateOrderItemData {
  orderItem_insert: OrderItem_Key;
}
```
### Using `CreateOrderItem`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createOrderItem, CreateOrderItemVariables } from '@dataconnect/generated';

// The `CreateOrderItem` mutation requires an argument of type `CreateOrderItemVariables`:
const createOrderItemVars: CreateOrderItemVariables = {
  orderId: ..., 
  watchId: ..., 
  priceAtPurchase: ..., 
};

// Call the `createOrderItem()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createOrderItem(createOrderItemVars);
// Variables can be defined inline as well.
const { data } = await createOrderItem({ orderId: ..., watchId: ..., priceAtPurchase: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createOrderItem(dataConnect, createOrderItemVars);

console.log(data.orderItem_insert);

// Or, you can use the `Promise` API.
createOrderItem(createOrderItemVars).then((response) => {
  const data = response.data;
  console.log(data.orderItem_insert);
});
```

### Using `CreateOrderItem`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createOrderItemRef, CreateOrderItemVariables } from '@dataconnect/generated';

// The `CreateOrderItem` mutation requires an argument of type `CreateOrderItemVariables`:
const createOrderItemVars: CreateOrderItemVariables = {
  orderId: ..., 
  watchId: ..., 
  priceAtPurchase: ..., 
};

// Call the `createOrderItemRef()` function to get a reference to the mutation.
const ref = createOrderItemRef(createOrderItemVars);
// Variables can be defined inline as well.
const ref = createOrderItemRef({ orderId: ..., watchId: ..., priceAtPurchase: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createOrderItemRef(dataConnect, createOrderItemVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.orderItem_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.orderItem_insert);
});
```

## UpdateOrderItem
You can execute the `UpdateOrderItem` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateOrderItem(vars: UpdateOrderItemVariables): MutationPromise<UpdateOrderItemData, UpdateOrderItemVariables>;

interface UpdateOrderItemRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateOrderItemVariables): MutationRef<UpdateOrderItemData, UpdateOrderItemVariables>;
}
export const updateOrderItemRef: UpdateOrderItemRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateOrderItem(dc: DataConnect, vars: UpdateOrderItemVariables): MutationPromise<UpdateOrderItemData, UpdateOrderItemVariables>;

interface UpdateOrderItemRef {
  ...
  (dc: DataConnect, vars: UpdateOrderItemVariables): MutationRef<UpdateOrderItemData, UpdateOrderItemVariables>;
}
export const updateOrderItemRef: UpdateOrderItemRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateOrderItemRef:
```typescript
const name = updateOrderItemRef.operationName;
console.log(name);
```

### Variables
The `UpdateOrderItem` mutation requires an argument of type `UpdateOrderItemVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateOrderItemVariables {
  id: UUIDString;
  price: number;
}
```
### Return Type
Recall that executing the `UpdateOrderItem` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateOrderItemData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateOrderItemData {
  orderItem_update?: OrderItem_Key | null;
}
```
### Using `UpdateOrderItem`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateOrderItem, UpdateOrderItemVariables } from '@dataconnect/generated';

// The `UpdateOrderItem` mutation requires an argument of type `UpdateOrderItemVariables`:
const updateOrderItemVars: UpdateOrderItemVariables = {
  id: ..., 
  price: ..., 
};

// Call the `updateOrderItem()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateOrderItem(updateOrderItemVars);
// Variables can be defined inline as well.
const { data } = await updateOrderItem({ id: ..., price: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateOrderItem(dataConnect, updateOrderItemVars);

console.log(data.orderItem_update);

// Or, you can use the `Promise` API.
updateOrderItem(updateOrderItemVars).then((response) => {
  const data = response.data;
  console.log(data.orderItem_update);
});
```

### Using `UpdateOrderItem`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateOrderItemRef, UpdateOrderItemVariables } from '@dataconnect/generated';

// The `UpdateOrderItem` mutation requires an argument of type `UpdateOrderItemVariables`:
const updateOrderItemVars: UpdateOrderItemVariables = {
  id: ..., 
  price: ..., 
};

// Call the `updateOrderItemRef()` function to get a reference to the mutation.
const ref = updateOrderItemRef(updateOrderItemVars);
// Variables can be defined inline as well.
const ref = updateOrderItemRef({ id: ..., price: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateOrderItemRef(dataConnect, updateOrderItemVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.orderItem_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.orderItem_update);
});
```

## DeleteOrderItem
You can execute the `DeleteOrderItem` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteOrderItem(vars: DeleteOrderItemVariables): MutationPromise<DeleteOrderItemData, DeleteOrderItemVariables>;

interface DeleteOrderItemRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteOrderItemVariables): MutationRef<DeleteOrderItemData, DeleteOrderItemVariables>;
}
export const deleteOrderItemRef: DeleteOrderItemRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteOrderItem(dc: DataConnect, vars: DeleteOrderItemVariables): MutationPromise<DeleteOrderItemData, DeleteOrderItemVariables>;

interface DeleteOrderItemRef {
  ...
  (dc: DataConnect, vars: DeleteOrderItemVariables): MutationRef<DeleteOrderItemData, DeleteOrderItemVariables>;
}
export const deleteOrderItemRef: DeleteOrderItemRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteOrderItemRef:
```typescript
const name = deleteOrderItemRef.operationName;
console.log(name);
```

### Variables
The `DeleteOrderItem` mutation requires an argument of type `DeleteOrderItemVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteOrderItemVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteOrderItem` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteOrderItemData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteOrderItemData {
  orderItem_delete?: OrderItem_Key | null;
}
```
### Using `DeleteOrderItem`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteOrderItem, DeleteOrderItemVariables } from '@dataconnect/generated';

// The `DeleteOrderItem` mutation requires an argument of type `DeleteOrderItemVariables`:
const deleteOrderItemVars: DeleteOrderItemVariables = {
  id: ..., 
};

// Call the `deleteOrderItem()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteOrderItem(deleteOrderItemVars);
// Variables can be defined inline as well.
const { data } = await deleteOrderItem({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteOrderItem(dataConnect, deleteOrderItemVars);

console.log(data.orderItem_delete);

// Or, you can use the `Promise` API.
deleteOrderItem(deleteOrderItemVars).then((response) => {
  const data = response.data;
  console.log(data.orderItem_delete);
});
```

### Using `DeleteOrderItem`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteOrderItemRef, DeleteOrderItemVariables } from '@dataconnect/generated';

// The `DeleteOrderItem` mutation requires an argument of type `DeleteOrderItemVariables`:
const deleteOrderItemVars: DeleteOrderItemVariables = {
  id: ..., 
};

// Call the `deleteOrderItemRef()` function to get a reference to the mutation.
const ref = deleteOrderItemRef(deleteOrderItemVars);
// Variables can be defined inline as well.
const ref = deleteOrderItemRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteOrderItemRef(dataConnect, deleteOrderItemVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.orderItem_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.orderItem_delete);
});
```

## CreateCollection
You can execute the `CreateCollection` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createCollection(vars?: CreateCollectionVariables): MutationPromise<CreateCollectionData, CreateCollectionVariables>;

interface CreateCollectionRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars?: CreateCollectionVariables): MutationRef<CreateCollectionData, CreateCollectionVariables>;
}
export const createCollectionRef: CreateCollectionRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createCollection(dc: DataConnect, vars?: CreateCollectionVariables): MutationPromise<CreateCollectionData, CreateCollectionVariables>;

interface CreateCollectionRef {
  ...
  (dc: DataConnect, vars?: CreateCollectionVariables): MutationRef<CreateCollectionData, CreateCollectionVariables>;
}
export const createCollectionRef: CreateCollectionRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createCollectionRef:
```typescript
const name = createCollectionRef.operationName;
console.log(name);
```

### Variables
The `CreateCollection` mutation has an optional argument of type `CreateCollectionVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateCollectionVariables {
  name?: string | null;
  description?: string | null;
}
```
### Return Type
Recall that executing the `CreateCollection` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateCollectionData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateCollectionData {
  watchCollection_insert: WatchCollection_Key;
}
```
### Using `CreateCollection`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createCollection, CreateCollectionVariables } from '@dataconnect/generated';

// The `CreateCollection` mutation has an optional argument of type `CreateCollectionVariables`:
const createCollectionVars: CreateCollectionVariables = {
  name: ..., // optional
  description: ..., // optional
};

// Call the `createCollection()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createCollection(createCollectionVars);
// Variables can be defined inline as well.
const { data } = await createCollection({ name: ..., description: ..., });
// Since all variables are optional for this mutation, you can omit the `CreateCollectionVariables` argument.
const { data } = await createCollection();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createCollection(dataConnect, createCollectionVars);

console.log(data.watchCollection_insert);

// Or, you can use the `Promise` API.
createCollection(createCollectionVars).then((response) => {
  const data = response.data;
  console.log(data.watchCollection_insert);
});
```

### Using `CreateCollection`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createCollectionRef, CreateCollectionVariables } from '@dataconnect/generated';

// The `CreateCollection` mutation has an optional argument of type `CreateCollectionVariables`:
const createCollectionVars: CreateCollectionVariables = {
  name: ..., // optional
  description: ..., // optional
};

// Call the `createCollectionRef()` function to get a reference to the mutation.
const ref = createCollectionRef(createCollectionVars);
// Variables can be defined inline as well.
const ref = createCollectionRef({ name: ..., description: ..., });
// Since all variables are optional for this mutation, you can omit the `CreateCollectionVariables` argument.
const ref = createCollectionRef();

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createCollectionRef(dataConnect, createCollectionVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.watchCollection_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.watchCollection_insert);
});
```

## UpdateCollection
You can execute the `UpdateCollection` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateCollection(vars: UpdateCollectionVariables): MutationPromise<UpdateCollectionData, UpdateCollectionVariables>;

interface UpdateCollectionRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateCollectionVariables): MutationRef<UpdateCollectionData, UpdateCollectionVariables>;
}
export const updateCollectionRef: UpdateCollectionRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateCollection(dc: DataConnect, vars: UpdateCollectionVariables): MutationPromise<UpdateCollectionData, UpdateCollectionVariables>;

interface UpdateCollectionRef {
  ...
  (dc: DataConnect, vars: UpdateCollectionVariables): MutationRef<UpdateCollectionData, UpdateCollectionVariables>;
}
export const updateCollectionRef: UpdateCollectionRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateCollectionRef:
```typescript
const name = updateCollectionRef.operationName;
console.log(name);
```

### Variables
The `UpdateCollection` mutation requires an argument of type `UpdateCollectionVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateCollectionVariables {
  id: UUIDString;
  name?: string | null;
}
```
### Return Type
Recall that executing the `UpdateCollection` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateCollectionData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateCollectionData {
  watchCollection_update?: WatchCollection_Key | null;
}
```
### Using `UpdateCollection`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateCollection, UpdateCollectionVariables } from '@dataconnect/generated';

// The `UpdateCollection` mutation requires an argument of type `UpdateCollectionVariables`:
const updateCollectionVars: UpdateCollectionVariables = {
  id: ..., 
  name: ..., // optional
};

// Call the `updateCollection()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateCollection(updateCollectionVars);
// Variables can be defined inline as well.
const { data } = await updateCollection({ id: ..., name: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateCollection(dataConnect, updateCollectionVars);

console.log(data.watchCollection_update);

// Or, you can use the `Promise` API.
updateCollection(updateCollectionVars).then((response) => {
  const data = response.data;
  console.log(data.watchCollection_update);
});
```

### Using `UpdateCollection`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateCollectionRef, UpdateCollectionVariables } from '@dataconnect/generated';

// The `UpdateCollection` mutation requires an argument of type `UpdateCollectionVariables`:
const updateCollectionVars: UpdateCollectionVariables = {
  id: ..., 
  name: ..., // optional
};

// Call the `updateCollectionRef()` function to get a reference to the mutation.
const ref = updateCollectionRef(updateCollectionVars);
// Variables can be defined inline as well.
const ref = updateCollectionRef({ id: ..., name: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateCollectionRef(dataConnect, updateCollectionVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.watchCollection_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.watchCollection_update);
});
```

## DeleteCollection
You can execute the `DeleteCollection` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteCollection(vars: DeleteCollectionVariables): MutationPromise<DeleteCollectionData, DeleteCollectionVariables>;

interface DeleteCollectionRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteCollectionVariables): MutationRef<DeleteCollectionData, DeleteCollectionVariables>;
}
export const deleteCollectionRef: DeleteCollectionRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteCollection(dc: DataConnect, vars: DeleteCollectionVariables): MutationPromise<DeleteCollectionData, DeleteCollectionVariables>;

interface DeleteCollectionRef {
  ...
  (dc: DataConnect, vars: DeleteCollectionVariables): MutationRef<DeleteCollectionData, DeleteCollectionVariables>;
}
export const deleteCollectionRef: DeleteCollectionRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteCollectionRef:
```typescript
const name = deleteCollectionRef.operationName;
console.log(name);
```

### Variables
The `DeleteCollection` mutation requires an argument of type `DeleteCollectionVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteCollectionVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteCollection` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteCollectionData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteCollectionData {
  watchCollection_delete?: WatchCollection_Key | null;
}
```
### Using `DeleteCollection`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteCollection, DeleteCollectionVariables } from '@dataconnect/generated';

// The `DeleteCollection` mutation requires an argument of type `DeleteCollectionVariables`:
const deleteCollectionVars: DeleteCollectionVariables = {
  id: ..., 
};

// Call the `deleteCollection()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteCollection(deleteCollectionVars);
// Variables can be defined inline as well.
const { data } = await deleteCollection({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteCollection(dataConnect, deleteCollectionVars);

console.log(data.watchCollection_delete);

// Or, you can use the `Promise` API.
deleteCollection(deleteCollectionVars).then((response) => {
  const data = response.data;
  console.log(data.watchCollection_delete);
});
```

### Using `DeleteCollection`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteCollectionRef, DeleteCollectionVariables } from '@dataconnect/generated';

// The `DeleteCollection` mutation requires an argument of type `DeleteCollectionVariables`:
const deleteCollectionVars: DeleteCollectionVariables = {
  id: ..., 
};

// Call the `deleteCollectionRef()` function to get a reference to the mutation.
const ref = deleteCollectionRef(deleteCollectionVars);
// Variables can be defined inline as well.
const ref = deleteCollectionRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteCollectionRef(dataConnect, deleteCollectionVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.watchCollection_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.watchCollection_delete);
});
```

## AddToCollection
You can execute the `AddToCollection` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
addToCollection(vars: AddToCollectionVariables): MutationPromise<AddToCollectionData, AddToCollectionVariables>;

interface AddToCollectionRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: AddToCollectionVariables): MutationRef<AddToCollectionData, AddToCollectionVariables>;
}
export const addToCollectionRef: AddToCollectionRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
addToCollection(dc: DataConnect, vars: AddToCollectionVariables): MutationPromise<AddToCollectionData, AddToCollectionVariables>;

interface AddToCollectionRef {
  ...
  (dc: DataConnect, vars: AddToCollectionVariables): MutationRef<AddToCollectionData, AddToCollectionVariables>;
}
export const addToCollectionRef: AddToCollectionRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the addToCollectionRef:
```typescript
const name = addToCollectionRef.operationName;
console.log(name);
```

### Variables
The `AddToCollection` mutation requires an argument of type `AddToCollectionVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface AddToCollectionVariables {
  collectionId: UUIDString;
  watchId: UUIDString;
}
```
### Return Type
Recall that executing the `AddToCollection` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `AddToCollectionData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface AddToCollectionData {
  collectionItem_insert: CollectionItem_Key;
}
```
### Using `AddToCollection`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, addToCollection, AddToCollectionVariables } from '@dataconnect/generated';

// The `AddToCollection` mutation requires an argument of type `AddToCollectionVariables`:
const addToCollectionVars: AddToCollectionVariables = {
  collectionId: ..., 
  watchId: ..., 
};

// Call the `addToCollection()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await addToCollection(addToCollectionVars);
// Variables can be defined inline as well.
const { data } = await addToCollection({ collectionId: ..., watchId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await addToCollection(dataConnect, addToCollectionVars);

console.log(data.collectionItem_insert);

// Or, you can use the `Promise` API.
addToCollection(addToCollectionVars).then((response) => {
  const data = response.data;
  console.log(data.collectionItem_insert);
});
```

### Using `AddToCollection`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, addToCollectionRef, AddToCollectionVariables } from '@dataconnect/generated';

// The `AddToCollection` mutation requires an argument of type `AddToCollectionVariables`:
const addToCollectionVars: AddToCollectionVariables = {
  collectionId: ..., 
  watchId: ..., 
};

// Call the `addToCollectionRef()` function to get a reference to the mutation.
const ref = addToCollectionRef(addToCollectionVars);
// Variables can be defined inline as well.
const ref = addToCollectionRef({ collectionId: ..., watchId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = addToCollectionRef(dataConnect, addToCollectionVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.collectionItem_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.collectionItem_insert);
});
```

## RemoveFromCollection
You can execute the `RemoveFromCollection` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
removeFromCollection(vars: RemoveFromCollectionVariables): MutationPromise<RemoveFromCollectionData, RemoveFromCollectionVariables>;

interface RemoveFromCollectionRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: RemoveFromCollectionVariables): MutationRef<RemoveFromCollectionData, RemoveFromCollectionVariables>;
}
export const removeFromCollectionRef: RemoveFromCollectionRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
removeFromCollection(dc: DataConnect, vars: RemoveFromCollectionVariables): MutationPromise<RemoveFromCollectionData, RemoveFromCollectionVariables>;

interface RemoveFromCollectionRef {
  ...
  (dc: DataConnect, vars: RemoveFromCollectionVariables): MutationRef<RemoveFromCollectionData, RemoveFromCollectionVariables>;
}
export const removeFromCollectionRef: RemoveFromCollectionRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the removeFromCollectionRef:
```typescript
const name = removeFromCollectionRef.operationName;
console.log(name);
```

### Variables
The `RemoveFromCollection` mutation requires an argument of type `RemoveFromCollectionVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface RemoveFromCollectionVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `RemoveFromCollection` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `RemoveFromCollectionData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface RemoveFromCollectionData {
  collectionItem_delete?: CollectionItem_Key | null;
}
```
### Using `RemoveFromCollection`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, removeFromCollection, RemoveFromCollectionVariables } from '@dataconnect/generated';

// The `RemoveFromCollection` mutation requires an argument of type `RemoveFromCollectionVariables`:
const removeFromCollectionVars: RemoveFromCollectionVariables = {
  id: ..., 
};

// Call the `removeFromCollection()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await removeFromCollection(removeFromCollectionVars);
// Variables can be defined inline as well.
const { data } = await removeFromCollection({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await removeFromCollection(dataConnect, removeFromCollectionVars);

console.log(data.collectionItem_delete);

// Or, you can use the `Promise` API.
removeFromCollection(removeFromCollectionVars).then((response) => {
  const data = response.data;
  console.log(data.collectionItem_delete);
});
```

### Using `RemoveFromCollection`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, removeFromCollectionRef, RemoveFromCollectionVariables } from '@dataconnect/generated';

// The `RemoveFromCollection` mutation requires an argument of type `RemoveFromCollectionVariables`:
const removeFromCollectionVars: RemoveFromCollectionVariables = {
  id: ..., 
};

// Call the `removeFromCollectionRef()` function to get a reference to the mutation.
const ref = removeFromCollectionRef(removeFromCollectionVars);
// Variables can be defined inline as well.
const ref = removeFromCollectionRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = removeFromCollectionRef(dataConnect, removeFromCollectionVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.collectionItem_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.collectionItem_delete);
});
```

## UpdateCollectionItem
You can execute the `UpdateCollectionItem` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateCollectionItem(vars: UpdateCollectionItemVariables): MutationPromise<UpdateCollectionItemData, UpdateCollectionItemVariables>;

interface UpdateCollectionItemRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateCollectionItemVariables): MutationRef<UpdateCollectionItemData, UpdateCollectionItemVariables>;
}
export const updateCollectionItemRef: UpdateCollectionItemRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateCollectionItem(dc: DataConnect, vars: UpdateCollectionItemVariables): MutationPromise<UpdateCollectionItemData, UpdateCollectionItemVariables>;

interface UpdateCollectionItemRef {
  ...
  (dc: DataConnect, vars: UpdateCollectionItemVariables): MutationRef<UpdateCollectionItemData, UpdateCollectionItemVariables>;
}
export const updateCollectionItemRef: UpdateCollectionItemRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateCollectionItemRef:
```typescript
const name = updateCollectionItemRef.operationName;
console.log(name);
```

### Variables
The `UpdateCollectionItem` mutation requires an argument of type `UpdateCollectionItemVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateCollectionItemVariables {
  id: UUIDString;
  addedAt: TimestampString;
}
```
### Return Type
Recall that executing the `UpdateCollectionItem` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateCollectionItemData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateCollectionItemData {
  collectionItem_update?: CollectionItem_Key | null;
}
```
### Using `UpdateCollectionItem`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateCollectionItem, UpdateCollectionItemVariables } from '@dataconnect/generated';

// The `UpdateCollectionItem` mutation requires an argument of type `UpdateCollectionItemVariables`:
const updateCollectionItemVars: UpdateCollectionItemVariables = {
  id: ..., 
  addedAt: ..., 
};

// Call the `updateCollectionItem()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateCollectionItem(updateCollectionItemVars);
// Variables can be defined inline as well.
const { data } = await updateCollectionItem({ id: ..., addedAt: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateCollectionItem(dataConnect, updateCollectionItemVars);

console.log(data.collectionItem_update);

// Or, you can use the `Promise` API.
updateCollectionItem(updateCollectionItemVars).then((response) => {
  const data = response.data;
  console.log(data.collectionItem_update);
});
```

### Using `UpdateCollectionItem`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateCollectionItemRef, UpdateCollectionItemVariables } from '@dataconnect/generated';

// The `UpdateCollectionItem` mutation requires an argument of type `UpdateCollectionItemVariables`:
const updateCollectionItemVars: UpdateCollectionItemVariables = {
  id: ..., 
  addedAt: ..., 
};

// Call the `updateCollectionItemRef()` function to get a reference to the mutation.
const ref = updateCollectionItemRef(updateCollectionItemVars);
// Variables can be defined inline as well.
const ref = updateCollectionItemRef({ id: ..., addedAt: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateCollectionItemRef(dataConnect, updateCollectionItemVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.collectionItem_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.collectionItem_update);
});
```

