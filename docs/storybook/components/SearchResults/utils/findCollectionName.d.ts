import { default as DiscoveryV2 } from 'ibm-watson/discovery/v2';
export declare const findCollectionName: (collectionResponse: DiscoveryV2.ListCollectionsResponse | undefined, queryResult: DiscoveryV2.QueryResult | DiscoveryV2.QueryTableResult) => string;
