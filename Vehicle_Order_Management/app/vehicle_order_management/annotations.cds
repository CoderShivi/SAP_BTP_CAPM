using service.srv.vehicleServices as service from '../../srv/service';

annotate service.Vehicles with @(
    UI.FieldGroup #GeneratedGroup: {
        $Type: 'UI.FieldGroupType',
        Data : [
            {
                $Type: 'UI.DataField',
                Label: 'id',
                Value: id,
            },
            {
                $Type: 'UI.DataField',
                Label: 'modelName',
                Value: modelName,
            },
            {
                $Type: 'UI.DataField',
                Label: 'price',
                Value: price,
            },
            {
                $Type: 'UI.DataField',
                Label: 'status',
                Value: status,
            },
            {
                $Type: 'UI.DataField',
                Label: 'state_name',
                Value: state_name,
            },
        ],
    },
    UI.HeaderInfo                : {
        $Type:'UI.HeaderInfoType',
        TypeName:'Vehicle'
    },
    UI.Facets                    : [{
        $Type : 'UI.ReferenceFacet',
        ID    : 'GeneratedFacet1',
        Label : 'General Information',
        Target: '@UI.FieldGroup#GeneratedGroup',
    }, ],
    UI.LineItem                  : [
        {
            $Type: 'UI.DataField',
            Label: 'id',
            Value: id,
        },
        {
            $Type: 'UI.DataField',
            Label: 'modelName',
            Value: modelName,
        },
        {
            $Type: 'UI.DataField',
            Label: 'price',
            Value: price,
        },
        {
            $Type: 'UI.DataField',
            Label: 'status',
            Value: status,
        },
        {
            $Type: 'UI.DataField',
            Label: 'state_name',
            Value: state_name,
        },
    ],
    UI.HeaderFacets : [
        
    ],
    UI.FieldGroup #Vehicles : {
        $Type : 'UI.FieldGroupType',
        Data : [
        ],
    },
    UI.SelectionFields : [
        state.name,
        state.prefix,
        state.tax,
    ],
);

annotate service.Vehicles with {
    dealer @(
        Common.ValueList: {
            $Type         : 'Common.ValueListType',
            CollectionPath: 'dealers',
            Parameters    : [
                {
                    $Type            : 'Common.ValueListParameterInOut',
                    LocalDataProperty: dealer_id,
                    ValueListProperty: 'id',
                },
                {
                    $Type            : 'Common.ValueListParameterDisplayOnly',
                    ValueListProperty: 'name',
                },
                {
                    $Type            : 'Common.ValueListParameterDisplayOnly',
                    ValueListProperty: 'locations',
                },
                {
                    $Type            : 'Common.ValueListParameterDisplayOnly',
                    ValueListProperty: 'phoneNo',
                },
                {
                    $Type            : 'Common.ValueListParameterDisplayOnly',
                    ValueListProperty: 'email',
                },
            ],
        },
        Common.Label : 'Dealers',
    )
};

annotate service.Vehicles with {
    state @Common.ValueList: {
        $Type         : 'Common.ValueListType',
        CollectionPath: 'State_tax',
        Parameters    : [
            {
                $Type            : 'Common.ValueListParameterInOut',
                LocalDataProperty: state_name,
                ValueListProperty: 'name',
            },
            {
                $Type            : 'Common.ValueListParameterDisplayOnly',
                ValueListProperty: 'tax',
            },
            {
                $Type            : 'Common.ValueListParameterDisplayOnly',
                ValueListProperty: 'prefix',
            },
        ],
    }
};
annotate service.State_tax with {
    name @Common.Label : 'State'
};

annotate service.State_tax with {
    prefix @Common.Label : 'state/prefix'
};

annotate service.State_tax with {
    tax @Common.Label : 'state/tax'
};

