declare function defineEventHandler(handler: (event: any) => any): any
declare function setHeader(event: any, name: string, value: string): void
declare function createError(options: { statusCode: number; statusMessage: string }): never
declare function getQuery(event: any): any
declare function readBody(event: any): Promise<any> 