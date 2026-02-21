import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    assignment_groups_module: {
                        table: 'sys_app_module'
                        id: 'f5ec13c93e3d474990c7ecf35a6aa856'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: '8bff5246d70440d2a8d68d66237aaa6c'
                    }
                    config_separator_module: {
                        table: 'sys_app_module'
                        id: 'd2890ff5ba5d4ef98c47e0f7f7d0a62c'
                    }
                    facilities_teams_menu: {
                        table: 'sys_app_application'
                        id: 'bcd884025f28489aaa73911876f33b9b'
                    }
                    facilities_teams_notification: {
                        table: 'sys_script'
                        id: 'bd55f97cf4dc48d7b3e4ea735b760b0c'
                    }
                    my_work_orders_module: {
                        table: 'sys_app_module'
                        id: 'ae47c55c74de48c781cc4048a332a989'
                    }
                    new_work_order_module: {
                        table: 'sys_app_module'
                        id: '9f08b59f69004cd69a66d3bce37497ee'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '2fdbdc631d364cbaa3429c39375ab81a'
                    }
                    reports_separator_module: {
                        table: 'sys_app_module'
                        id: '07452461323b4fb4a3196bef6ada88e3'
                    }
                    resend_notification_route: {
                        table: 'sys_ws_operation'
                        id: 'b3bd68a70a5f453c9ec7d3b74eaf5261'
                    }
                    send_test_route: {
                        table: 'sys_ws_operation'
                        id: '54b8d3c41f6b4836a3950fb8d97933b4'
                    }
                    'src_server_business-rules_assignment-notification_js': {
                        table: 'sys_module'
                        id: '0e4dab97f8e14892a9af28be3663ead9'
                    }
                    'src_server_rest-apis_teams-management_js': {
                        table: 'sys_module'
                        id: '22a9179fb9664c97b390246f6e33a3d2'
                    }
                    'src_server_script-includes_teams-config-manager_js': {
                        table: 'sys_module'
                        id: 'a4467c8581ab4b2d85dd634c51d144f9'
                    }
                    'src_server_teams-integration_teams-service_js': {
                        table: 'sys_module'
                        id: 'd305fea62397483a9d5907c853ad1726'
                    }
                    teams_client_id: {
                        table: 'sys_properties'
                        id: 'bf3979192aa34966aada2f5f08d3af3d'
                    }
                    teams_client_secret: {
                        table: 'sys_properties'
                        id: '8d3021b0fc0c4e3096c3afe19090c9f4'
                    }
                    teams_config_manager: {
                        table: 'sys_script_include'
                        id: 'd62b23ea1a274057ac9ef1e8220e5afd'
                    }
                    teams_config_module: {
                        table: 'sys_app_module'
                        id: '4dc2bdd15b0c4169ac8ca87fb4955c22'
                    }
                    teams_default_channel_id: {
                        table: 'sys_properties'
                        id: '326d1f4581474d879e321f691b3c74eb'
                    }
                    teams_default_team_id: {
                        table: 'sys_properties'
                        id: '65d130fde1324f34be8cba070e78a88c'
                    }
                    teams_management_api: {
                        table: 'sys_ws_definition'
                        id: '8501a190889640bb8220892cf36f7e3d'
                    }
                    teams_message_type: {
                        table: 'sys_properties'
                        id: '04d5cd60885d4a33844feb307d6aa5d8'
                    }
                    teams_notification_status_module: {
                        table: 'sys_app_module'
                        id: '239959934c6741c68cbf1b5ea92912c8'
                    }
                    teams_tenant_id: {
                        table: 'sys_properties'
                        id: '838670bf11d944cdbdd14e13ea5b03c9'
                    }
                    test_connection_route: {
                        table: 'sys_ws_operation'
                        id: 'c313808cade949bda781403316344343'
                    }
                    work_orders_by_status_module: {
                        table: 'sys_app_module'
                        id: '051be65da96c4804a06a398cb1ae7f23'
                    }
                    work_orders_by_type_module: {
                        table: 'sys_app_module'
                        id: 'e8b19b7c67fb4cc4ade23bbd49c4e8d0'
                    }
                    work_orders_list_module: {
                        table: 'sys_app_module'
                        id: 'f11d54696dcf413aba0a8ed51ea8d4a7'
                    }
                }
                composite: [
                    {
                        table: 'sys_documentation'
                        id: '00009942e042475cb42416dc0c405d19'
                        key: {
                            name: 'x_1895146_faciliti_facilities_work_order'
                            element: 'teams_notification_sent'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '092041b4186f45c7ad019df164b679fe'
                        key: {
                            name: 'x_1895146_faciliti_facilities_work_order'
                            element: 'teams_notification_sent'
                            value: 'failed'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '22aab63ccbda46d696752d5028523de7'
                        key: {
                            name: 'x_1895146_faciliti_facilities_work_order'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2317f98f2d8546ecb3a93b81ca871b9e'
                        key: {
                            name: 'x_1895146_faciliti_facilities_work_order'
                            element: 'completion_notes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '291d4959da0749bdb18f88321653aa92'
                        key: {
                            name: 'x_1895146_faciliti_facilities_work_order'
                            element: 'estimated_hours'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '2be1a3d6b4a54cc8819208bd81b116db'
                        key: {
                            name: 'x_1895146_faciliti_facilities_work_order'
                            element: 'work_type'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2e6b2b18bd884d5e9e95478b3c2d7d71'
                        key: {
                            name: 'x_1895146_faciliti_facilities_work_order'
                            element: 'work_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3475d3be0cc246aba9e0c2722d69e1ae'
                        key: {
                            name: 'x_1895146_faciliti_facilities_work_order'
                            element: 'teams_notification_sent'
                            value: 'not_required'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3a57d6e080384d84ace29bd1c589486d'
                        key: {
                            name: 'x_1895146_faciliti_facilities_work_order'
                            element: 'teams_notification_sent'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3af70fad2ea1474a849489beafc701eb'
                        key: {
                            name: 'x_1895146_faciliti_facilities_work_order'
                            element: 'building'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3befb39a8949456e921b3425e1840f53'
                        key: {
                            name: 'x_1895146_faciliti_facilities_work_order'
                            element: 'work_type'
                            value: 'inspection'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3f13cd7962d24e0ca67cbd986ba7602d'
                        key: {
                            name: 'x_1895146_faciliti_facilities_work_order'
                            element: 'teams_notification_sent'
                            value: 'sent'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '402b5756ac874803aeffe2c321f80742'
                        key: {
                            name: 'x_1895146_faciliti_facilities_work_order'
                            element: 'completion_notes'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '553792aacb3a411480c26e1acda8dc58'
                        key: {
                            name: 'x_1895146_faciliti_facilities_work_order'
                            element: 'floor'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5c56d42522b24ea1b8d09f5c105f2aaf'
                        key: {
                            name: 'x_1895146_faciliti_facilities_work_order'
                            element: 'location'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7bc9f532019d4ff5a024a5fa8fae1c2f'
                        key: {
                            name: 'x_1895146_faciliti_facilities_work_order'
                            element: 'work_type'
                            value: 'repair'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '89901e8b5c2e49608874701cab84be99'
                        key: {
                            name: 'x_1895146_faciliti_facilities_work_order'
                            element: 'work_type'
                            value: 'maintenance'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8beed62f06134415a28e6d9cf66febfb'
                        key: {
                            name: 'x_1895146_faciliti_facilities_work_order'
                            element: 'teams_message_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a1b11c9a56bc4586af87cf2c320126df'
                        key: {
                            name: 'x_1895146_faciliti_facilities_work_order'
                            element: 'actual_hours'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a889519e6c904f8ca4a72dcdc19cefe8'
                        key: {
                            name: 'x_1895146_faciliti_facilities_work_order'
                            element: 'work_type'
                            value: 'cleaning'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'aaad37de4335481ebc2fbb4837481186'
                        key: {
                            name: 'x_1895146_faciliti_facilities_work_order'
                            element: 'equipment_involved'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'ad2e2f0dd7864b87a8e301eeee736f3c'
                        key: {
                            name: 'x_1895146_faciliti_facilities_work_order'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'af2a5d4b339e48da9856b61696a3dcd7'
                        key: {
                            name: 'x_1895146_faciliti_facilities_work_order'
                            element: 'location'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b3a1a3c6aa7149c38aab15a3edccbbcf'
                        key: {
                            name: 'x_1895146_faciliti_facilities_work_order'
                            element: 'work_type'
                            value: 'emergency'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b866a9a78f174e65aca921ceb2ff805e'
                        key: {
                            name: 'x_1895146_faciliti_facilities_work_order'
                            element: 'work_type'
                            value: 'installation'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c5e32ae648cf447d82b700455b94484b'
                        key: {
                            name: 'x_1895146_faciliti_facilities_work_order'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'cd4f66ce250347ef8da06ed20284e413'
                        key: {
                            name: 'x_1895146_faciliti_facilities_work_order'
                            element: 'equipment_involved'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'd27a7c9857684c33afdb54c65b6ed496'
                        key: {
                            name: 'x_1895146_faciliti_facilities_work_order'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd86a3b6077524d9d973cebb6c4d4ceb3'
                        key: {
                            name: 'x_1895146_faciliti_facilities_work_order'
                            element: 'building'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd9c30e9457d74077acbf7ac12aad5dcf'
                        key: {
                            name: 'x_1895146_faciliti_facilities_work_order'
                            element: 'teams_message_id'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'dd1724fcc781414ca077474e85f6c39a'
                        key: {
                            name: 'x_1895146_faciliti_facilities_work_order'
                            element: 'teams_notification_sent'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e719c3b6e8f0411d9352b78c2c6e9940'
                        key: {
                            name: 'x_1895146_faciliti_facilities_work_order'
                            element: 'estimated_hours'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f2d41fee7e0045c88ba054a07267242e'
                        key: {
                            name: 'x_1895146_faciliti_facilities_work_order'
                            element: 'teams_notification_sent'
                            value: 'pending'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f52a49a6ad31420faabdbe0590be85a0'
                        key: {
                            name: 'x_1895146_faciliti_facilities_work_order'
                            element: 'actual_hours'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f67b2a2e3fdb49a19e9995a21a46ca2c'
                        key: {
                            name: 'x_1895146_faciliti_facilities_work_order'
                            element: 'floor'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f68c085fa5d443ff8a2e78c0c18ee5a1'
                        key: {
                            name: 'x_1895146_faciliti_facilities_work_order'
                            element: 'work_type'
                        }
                    },
                ]
            }
        }
    }
}
