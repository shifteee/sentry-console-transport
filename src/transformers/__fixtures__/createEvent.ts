import type { Breadcrumb as IBreadcrumb, Event as IEvent } from '@sentry/types';
import { Severity } from '@sentry/types';

class Breadcrumb implements IBreadcrumb {
    public type :string = 'test_type';
    public level :Severity = Severity.Error;
    public event_id :string = 'test_id';
    public category :string = 'test_categity';
    public message :string = 'test_message';
    public data :{ [key: string]: any; } = {
        key : 'test_data_val',
    };
    public timestamp :number = Date.now();

    constructor(params :Partial<IBreadcrumb>) {
        Object.assign(this, params);
    }
}



class Event implements IEvent {
    public event_id :string = 'test_id';
    public message :string = 'test_message';
    public timestamp :number = Date.now();
    public start_timestamp :number = Date.now();
    public level :Severity = Severity.Error;
    public platform :string = 'test_platform';
    public logger :string = 'test_logger';
    public server_name :string = 'test_server';
    public release :string = 'test_release'
    public dist :string = 'test_dist';
    public environment :string = 'test_environment';
    public sdk :SdkInfo;
        request?: Request;
        transaction?: string;
        modules?: {
            [key: string]: string;
        };
        fingerprint?: string[];
        exception?: {
            values?: Exception[];
        };
        stacktrace?: Stacktrace;

    public breadcrumbs :Breadcrumb[];
    // public 
}

function createEntity<T>(ctor :{ new(): T }, params? :{ [P in keyof T] :T[P] }) :T {
    return new ctor(params);
}

export default createEntity;
