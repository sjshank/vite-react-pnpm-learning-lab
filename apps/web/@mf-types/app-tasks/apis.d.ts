
    export type RemoteKeys = 'app-tasks/components';
    type PackageType<T> = T extends 'app-tasks/components' ? typeof import('app-tasks/components') :any;