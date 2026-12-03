// COPY OF read-rdfs-ontology.mjs

import { 
  t, selectUserLiteral,
  schema,
} from "../../utils/rdf-utils.mjs";

import {
  rdfType,
  rdfsLabel,
  rdfsComment,
  rdfsClass,
  rdfProperty,
  rdfsDatatype,
  rdfsDomain,
  rdfsRange,
  rdfsSubPropertyOf,
  rdfsSubClassOf,

  qrmswInterface,
  qrmswClass,
  qrmswMethod,
  qrmswProperty,
  qrmswObjectProperty,
  qrmswJsonProperty,
  qrmswSemanticProperty,
  qrmswParameter,
  qrmswJsonParameter,
  qrmswSemanticParameter,
  qrmswVariable,
  qrmswJsonVariable,
  qrmswSemanticVariable,
  qrmswValue,
  qrmswJsonValue,
  qrmswSemanticValue,
  qrmswRoleset,
  qrmswUserRole,
  qrmswFault,
  qrmsw_version,
  qrmsw_implements,
  qrmsw_extends,
  qrmsw_label,
  qrmsw_name,
  qrmsw_basePath,
  qrmsw_property,
  qrmsw_path,
  qrmsw_parameter,
  qrmsw_optional,
  qrmsw_private,
  qrmsw_userRole,
  qrmsw_parentRole,
  qrmsw_variable,
  qrmsw_type,
  qrmsw_returns,
  qrmsw_raises,
  qrmsw_schema,
  qrmsw_shape,
  qrmsw_comment,
} from '../../utils/rdf-constants.mjs'

// TODO 
/**
 * Returns a view model of the Qworum API descriptions.
 * @param {Object} dataset
 * @param {{prefixes: Object.<string, string>}} meta
 * @throws {TypeError}
 * @returns {{ontologyType: string, interfaces: Object[], classes: Object[], faults: Object[], rolesets: Object[]}}
 * @async
 */
function readQworumApiDecription(dataset, meta) {
  // console.debug(`Qworum API description`);
  const
  /** 
   * @type {Object} RDF dataset compliant with the rdf.js.org specification.
   * @see {@link https://rdf.js.org/dataset-spec/#dataset-interface | Dataset interface} 
   */
  interfacesDs = dataset.match(null, rdfType, qrmswInterface),
  classesDs    = dataset.match(null, rdfType, qrmswClass),
  faultsDs     = dataset.match(null, rdfType, qrmswFault),
  rolesetsDs   = dataset.match(null, rdfType, qrmswRoleset),
  viewModel    = meta;

  viewModel.interfaces = [];
  viewModel.classes    = [];
  viewModel.faults     = [];
  viewModel.rolesets   = [];

  viewModel.interfaces.push({
    id: 'https://site.example/interfaces/application.ttl#v1.0.0',
    label: {en: 'Application interface'},
    extends: [],
    properties: [],
    methods: [
      { path: 'main/', label: { en: 'Main method' }, parameters: [], returns: null, raises: [] }
    ]
  });

  viewModel.interfaces.push({
    id: 'https://site.example/interfaces/email-client.ttl#v1.0.0',
    extends: ['https://site.example/interfaces/application.ttl#v1.0.0'],
    label: {en: 'Email client interface'},
    properties: [
      {name: 'contacts', type: 'https://site.example/interfaces.ttl#Contacts-1.0.0'},
      {name: 'rdf', shape: 'https://site.example/shape.ttl'},
      {name: 'json', schema: 'https://site.example/schema.json'}
    ],
    methods: [
      {
        label: {en: 'Main method'}, 
        path: 'main/',
        parameters: [
          {name: 'rdf', shape: 'https://site.example/shape.ttl'},
          {name: 'json', schema: 'https://site.example/schema.json'}
        ],
        returns: {shape: 'https://site.example/shape.ttl'},
        raises: ['https://site.example/faults.ttl#fault']
      }
    ]
  });

  viewModel.classes.push({
    id: 'https://site.example/classes/class.ttl#v1.0.0',
    implements: ['https://site.example/interfaces/email-client.ttl#v1.0.0'],
    label: {en: 'Application'},
    version: '1.0.0',
    basePath: ['/v:version', '/:language/v:version'],
    properties: [
      {name: 'contacts', type: 'https://site.example/classes.ttl#Contacts-1.0.0'},
      {name: 'rdf', shape: 'https://site.example/shape.ttl'},
      {name: 'json', schema: 'https://site.example/schema.json'}
    ],
    methods: [
      {
        label: {en: 'Main method'}, 
        path: 'main/',
        parameters: [
          {name: 'rdf', shape: 'https://site.example/shape.ttl'},
          {name: 'json', schema: 'https://site.example/schema.json'}
        ],
        returns: {shape: 'https://site.example/shape.ttl'},
        raises: ['https://site.example/faults.ttl#fault']
      }
    ]
  });

  // const viewModelFields = [viewModel.interfaces, viewModel.classes, viewModel.faults, viewModel.rolesets];

  // [interfacesDs, classesDs, faultsDs, rolesetsDs].forEach(
  //   ds => {
  //     const vm = viewModelFields.shift();
  //     for (const quad of ds) {
  //       const
  //       anIri       = quad.subject.value,
  //       label       = (
  //         selectUserLiteral(dataset.match(quad.subject, rdfsLabel))?.value.trim() 
  //         ?? selectUserLiteral(dataset.match(quad.subject, dctermsTitle))?.value.trim() 
  //         ?? ''
  //       ),
  //       description = (
  //         selectUserLiteral(dataset.match(quad.subject, rdfsComment))?.value.trim() 
  //         ?? selectUserLiteral(dataset.match(quad.subject, dctermsDescription))?.value.trim() 
  //         ?? selectUserLiteral(dataset.match(quad.subject, skosDefinition))?.value.trim() 
  //         ?? ''
  //       );
  //       vm.push({iri: anIri, label, description});
  //     }
  //   }
  // );

  // // predicates: domains and ranges
  // for (const quad of propertiesDs) {
  //   const 
  //   iri = quad.subject.value,
  //   vm  = viewModel.predicates.find(e => e.iri === iri);

  //   vm.domain = [];
  //   vm.range  = [];

  //   for (const q of dataset.match(quad.subject, rdfsDomain)) {
  //     vm.domain.push(q.object.value);
  //   }

  //   for (const q of dataset.match(quad.subject, rdfsRange)) {
  //     vm.range.push(q.object.value);
  //   }
    
  // }

  return viewModel;
}

export {readQworumApiDecription};
