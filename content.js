
/**
 * The untouched initial document
 * @type {string}
 */
const rawText = document.body ? document.body.innerText : "";
// if (!rawText.trim()) return;

if (isRdf(document.contentType)) showRdf(document.body.innerText);


/**
 * The main function of the content script.
 * @param {string} rdf 
 * @async
 */
async function showRdf(rdf) {
  // validate args
  if(!isString(rdf))throw new TypeError('not a string');

  // have the service worker parse the RDF
  const 
  request = {
    endpoint: 'get view model for rdf',
    body    : {rdf},
  },
  response = await chrome.runtime.sendMessage(request);
  // console.debug(`response`, response);
  if (!ok(response))return;

  const
  /**
   * The localisation languages available for the HTML template. The first is the default.
   */
  l10nLangs = ['en', 'fr', 'de', 'tr'],

  /** 
   * Localised template strings.
   * @type {Object.<string, Object.<string, string>>}
   * @see {@link https://www.emse.fr/~zimmermann/W3C/glossaire.html | Glossaire français-anglais pour les concepts de RDF 1.1} 
   **/
  l10n = {
    datasetTitle: {
      en: 'Dataset',
      fr: 'Jeu de données',
      de: 'Datensatz',
      tr: 'Veri kümesi',
    },
    prefixes: {
      en: 'Prefixes',
      fr: 'Préfixes',
      de: 'Präfixe',
      tr: 'Ön ekler',
    },
    prefix: {
      en: 'Prefix',
      fr: 'Préfixe',
      de: 'Präfix',
      tr: 'Ön ek',
    },
    namespaceIri: {
      en: 'Namespace IRI',
      fr: "IRI d'espace de noms",
      de: 'IRI des Namespaces',
      tr: "Ad alanının IRI'si",
    },
    statements: {
      en: 'Statements',
      fr: 'Affirmations',
      de: 'Erklärungen',
      tr: "Açıklamalar",
    },


    preferredPrefix: {
      en: 'Preferred prefix',
      fr: 'Préfixe préférée',
      de: 'Bevorzugtes Präfix',
      tr: 'Tercih edilen ön ek',
    },
    preferredNamespace: {
      en: 'Preferred namespace',
      fr: 'Espace de nom préféré',
      de: 'Bevorzugtes Namespace',
      tr: 'Tercih edilen ad alanı',
    },
    declaredPrefixes: {
      en: 'Prefixes',
      fr: 'Préfixes',
      de: 'Präfixe',
      tr: 'Ön ekler',
    },

    classes: {
      en: 'Classes',
      fr: 'Classes',
      de: 'Klassen',
      tr: 'Sınıflar',
    },
    classNameIri: {
      en: 'Class name / IRI',
      fr: 'Nom de classe / IRI',
      de: 'Klassenname / IRI',
      tr: 'Sınıf ismi / IRI',
    },
    description: {
      en: 'Description',
      fr: 'Description',
      de: 'Beschreibung',
      tr: 'Açıklama',
    },
    objectProperties: {
      en: 'Object properties',
      fr: 'Propriétés - objets',
      de: 'Objekt-Eigenschaften',
      tr: 'Obje yüklemleri',
    },
    objectPropertyIri: {
      en: 'Object property / IRI',
      fr: 'Propriété - objet / IRI',
      de: 'Objekt-Eigenschaft / IRI',
      tr: 'Obje yüklemi / IRI',
    },
    datatypeProperties: {
      en: 'Datatype properties',
      fr: 'Propriétés - types de données',
      de: 'Datenart-Eigenschaften',
      tr: 'Veri türü yüklemleri',
    },
    datatypePropertyIri: {
      en: 'Datatype property / IRI',
      fr: 'Propriété - type de données / IRI',
      de: 'Datenart-Eigenschaft / IRI',
      tr: 'Veri türü yüklemi / IRI',
    },
    datatypes: {
      en: 'Datatypes',
      fr: 'Types de données',
      de: 'Datenarte',
      tr: 'Veri türleri',
    },
    datatypeIri: {
      en: 'Datatype / IRI',
      fr: 'Type de données / IRI',
      de: 'Datenart / IRI',
      tr: 'Veri türü / IRI',
    },


    predicates: {
      en: 'Predicates / Properties',
      fr: 'Prédicats / Propriétés',
      de: 'Eigenschaften / Relationen',
      tr: 'Yüklemler / Özellikler',
    },
    predicateIri: {
      en: 'Predicate / IRI',
      fr: 'Prédicat / IRI',
      de: 'Eigenschaft / IRI',
      tr: 'Yüklem / IRI',
    },

    domain: {
      en: 'Domain (subject type)',
      fr: 'Domaine (type du sujet)',
      de: 'Domäne (Typus des Subjekts)',
      tr: 'Etki alanı (özne tipi)',
    },

    range: {
      en: 'Range (object type)',
      fr: "Portée (type de l'objet)",
      de: 'Bereich (Typus des Objekts)',
      tr: 'Aralık (nesne tipi)',
    },

    qworumApiDescriptionTitle: {
      en: 'Qworum API description',
      fr: "Description d'API Qworum",
      de: 'Qworum-API Beschreibung',
      tr: 'Qworum API izahı',
    },

    interfaces: {
      en: 'Interfaces',
      fr: 'Interfaces',
      de: 'Schnittstellen',
      tr: 'Arayüzler',
    },

    faults: {
      en: 'Faults',
      fr: 'Fautes',
      de: 'Fehler',
      tr: 'Hatalar',
    },

    faultIri: {
      en: 'Fault / IRI',
      fr: 'Faute / IRI',
      de: 'Fehler / IRI',
      tr: 'Hata / IRI',
    },

    rolesets: {
      en: 'Rolesets',
      fr: 'Jeux de rôles',
      de: 'Rollensätze',
      tr: 'Rol kümeleri',
    },

    rolesetIri: {
      en: 'Roleset / IRI',
      fr: 'Jeu de rôles / IRI',
      de: 'Rollensatz / IRI',
      tr: 'Rol kümesi / IRI',
    },


    viewRaw: {
      en: 'View raw',
      fr: "Voir l'original",
      de: 'Ursprungliches Dokument sehen',
      tr: 'Orijinal belgeyi görüntüle',
    },
    viewHtml: {
      en: 'View as HTML document',
      fr: 'Voir le HTML dérivé',
      de: 'Abgeleitetes HTML sehen',
      tr: "Türetilmiş HTML'yi görüntüle",
    },
    // mermaidLibraryUrl: {
    //   en: chrome.runtime.getURL('assets/html-templates/api-description/mermaid/12/mermaid.esm.min.mjs')
    // },
  },
  userLang  = navigator.language.split('-')[0].toLowerCase(),
  userLangs = navigator.languages.map(l => l.split('-')[0].toLowerCase()),
  // selectedLang = 'de';
  // selectedLang = 'fr';
  // selectedLang = `tr`;
  selectedLang = l10nLang( l10nLangs);

  // l10n.mermaidLibraryUrl.fr = l10n.mermaidLibraryUrl.en;
  // l10n.mermaidLibraryUrl.de = l10n.mermaidLibraryUrl.en;
  // l10n.mermaidLibraryUrl.tr = l10n.mermaidLibraryUrl.en;

  switch (response.body.documentType) {
    case 'API description':
      await showApiDescription(response.body, l10n, selectedLang);
      break;
    case 'ontology':
      switch (response.body.ontologyType) {
        case 'owl':
          // console.debug(`rendering owl`);
          await showOwlOntology(response.body, l10n, selectedLang);
          break;
        case 'rdfs':
          // console.debug(`rendering rdfs`);
          await showRdfsOntology(response.body, l10n, selectedLang);
          break;
        default:
            break;
      }
      break;
    case 'dataset':
      await showNonOntologyDataset(response.body, l10n, selectedLang);
      break;
    default:
      break;
  }
}




// libraries //////////////////////////////////////////////////////

/**
 * 
 * @param {string} text
 * @param {Object.<string, Object.<string, string>>} translations 
 * @param {string} selectedLang 
 * @returns {string}
 */
function localise(text, translations, selectedLang) {
  let res = text;
  for (const [term, termTranslations] of Object.entries(translations)) {
    res = res.replaceAll(`:${term}`, termTranslations[selectedLang] ?? '⁉️')
  }
  return res;
}

/**
 * 
 * @param {{documentType: string, prefixes: Object.<string, string>, interfaces: Object[], classes: Object[], faults: Object[], rolesets: Object[]}} viewModel
 * @param {Object.<string, Object.<string, string>>} translations 
 * @param {string} selectedLang 
 */
async function showApiDescription(viewModel, translations, selectedLang) {
  await loadTemplate('api-description', translations, selectedLang);
  const
  ui = {
    interfaces: {
      badge: document.querySelector('.rdf-viewer section#interfaces .badge'),
      pre  : document.querySelector('.rdf-viewer section#interfaces pre'),
    },
    classes: {
      badge: document.querySelector('.rdf-viewer section#classes .badge'),
      pre  : document.querySelector('.rdf-viewer section#classes pre'),
    },
    faults: {
      badge    : document.querySelector('.rdf-viewer section#faults .badge'),
      tableBody: document.querySelector('.rdf-viewer section#faults .entity-table tbody'),
    },
    rolesets: {
      badge    : document.querySelector('.rdf-viewer section#rolesets .badge'),
      tableBody: document.querySelector('.rdf-viewer section#rolesets .entity-table tbody'),
    },
  };
  ui.interfaces.badge.innerText = Object.entries(viewModel.interfaces).length;
  ui.classes.badge.innerText    = Object.entries(viewModel.classes).length;
  ui.faults.badge.innerText     = Object.entries(viewModel.faults).length;
  ui.rolesets.badge.innerText   = Object.entries(viewModel.rolesets).length;

  // BUG injection risk
  let view = '';
  for (const c of viewModel.classes) {
    view += viewUnit(c, true, selectedLang);
  }
  ui.classes.pre.innerHTML = view;

  view = '';
  for (const c of viewModel.interfaces) {
    view += viewUnit(c, false, selectedLang);
  }
  ui.interfaces.pre.innerHTML = view;
}

/**
 * 
 * @param {Object} c 
 * @param {boolean} isClass 
 * @returns {string}
 */
function viewUnit(c, isClass, selectedLang) {
  const
  id         = new URL(c.id),
  isIdInPage = id.href.startsWith(`${document.location.origin}${document.location.pathname}#`);
  hash       = id.hash.substring(1);

  let view = '';
  if (c.label) {
    view += `<a ${isIdInPage ? 'id="'+hash+'"' : ''} href="${new URL(c.id)}" target="_blank"><strong>${isClass ? 'class' : 'interface'}</strong> ${c.label[selectedLang] ?? c.label[''] ?? ''}</a>`;
  } else {
    view += `<a ${isIdInPage ? 'id="'+hash+'"' : ''} href="${new URL(c.id)}" target="_blank"><strong>${isClass ? 'class' : 'interface'}</strong> <code>${c.id}</code></a>`;
  }
  if (isClass) {
    if (c.implements) {
      view += ` implements ${''}\n`;
    } else view += `\n`;
    view += `  version = '${c.version}'\n  basePaths = [${c.basePath.map(p => `"${p.replaceAll(':version', c.version)}"`).join(', ')}]\n`;
  } else {
    if (c.extends) {
      view += ` extends ${''}\n`;
    } else view += `\n`;
  }

  const properties = c.properties ?? [];
  if (properties.length > 0) {
    view += `  <strong>properties</strong>\n`;
    for (const p of properties) {
      view += `    ${p.name}`;
      if (p.type) {
        view += `: <a href="${new URL(p.type)}" target="_blank">Class</a>\n`;
      } else if (p.schema) {
        view += `: <a href="${new URL(p.schema)}" target="_blank">JSON Schema</a>\n`;
      } else if (p.shape) {
        view += `: <a href="${new URL(p.shape)}" target="_blank">SHACL shape</a>\n`;
      }
    }
    view += `\n`;
  }

  const methods = c.methods ?? [];
  if (methods.length > 0) {
    view += `  <strong>methods</strong>\n`;
    for (const m of methods) {
      view += `  ${m.label[selectedLang] ?? m.label[''] ?? '⍁⍁⍁'}\n    path = ${m.path}\n`;
      const params = m.parameters ?? [];
      if (params.length > 0) {
        view += `    parameters\n`;
        for (const param of params) {
          view += `      ${param.name}`;
          if (param.type) {
            view += `: <a href="${new URL(param.type)}" target="_blank">Class</a>\n`;
          } else if (param.schema) {
            view += `: <a href="${new URL(param.schema)}" target="_blank">JSON Schema</a>\n`;
          } else if (param.shape) {
            view += `: <a href="${new URL(param.shape)}" target="_blank">SHACL shape</a>\n`;
          }
        }
      }
      if (m.returns) {
        view += `    returns `;
        if (m.returns.schema) {
          view += `<a href="${new URL(m.returns.schema)}" target="_blank">JSON Schema</a>\n`;
        } else if (m.returns.shape) {
          view += `<a href="${new URL(m.returns.shape)}" target="_blank">SHACL shape</a>\n`;
        }
      }
      const faults = m.raises ?? [];
      if (faults.length > 0) {
        view += `    raises\n`;
        for (const f of faults) {
          view += `      <a href="${f}" target="_blank">${f}</a>\n`; // BUG injection risk
        }
      }
    }
    view += `\n`;
  }
  
  view += `\n`;
  // classView += `}`;

  return view;
}


/**
 * 
 * @param {string} templateName
 * @param {Object.<string, Object.<string, string>>} translations 
 * @param {string} selectedLang 
 */
async function loadTemplate(templateName, translations, selectedLang) {
  // style
  const
  style    = await (await fetch(chrome.runtime.getURL('assets/html-templates/style.css'))).text(),
  styleTag = document.createElement('style');
  
  styleTag.textContent = style; document.head.appendChild(styleTag);

  // body
  const body = localise(
    await (await fetch(chrome.runtime.getURL(`assets/html-templates/${templateName}/body.html`))).text(),
    translations, selectedLang
  );
  document.body.classList.add('rdf-viewer');
  document.body.innerHTML = body;

  // view-mode toggler
  let showingRaw = false;
  document.getElementById('toggleRawBtn').addEventListener('click', () => {
    showingRaw = !showingRaw;
    if (showingRaw) {
      document.body.innerHTML = `<pre style="white-space: pre-wrap; word-break: break-all; padding: 20px; font-family: monospace;">${rawText.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</pre><button class="toggle-raw-btn" id="toggleRawBtn">${translations.viewHtml[selectedLang]}</button>`;
      document.getElementById('toggleRawBtn').addEventListener('click', () => location.reload());
    }
  });
}

/**
 * 
 * @param {{documentType: string, prefixes: Object.<string, string>, statements: Object[]}} viewModel
 * @param {Object.<string, Object.<string, string>>} translations 
 * @param {string} selectedLang 
 */
async function showNonOntologyDataset(viewModel, translations, selectedLang) {
  // console.debug(`non-ontology dataset`);
  await loadTemplate('dataset', translations, selectedLang);
  const 
  foaf   = 'http://xmlns.com/foaf/0.1/',
  schema = 'https://schema.org/',
  rdfs   = 'http://www.w3.org/2000/01/rdf-schema#',
  qrmm   = 'https://vocab.qworum.net/qrmm.ttl#',
  ui     = {
    // title      : document.querySelector('.rdf-viewer header > h1'),
    // description: document.querySelector('.rdf-viewer header > p'),
    prefixes: {
      badge      : document.querySelector('.rdf-viewer section#prefixes .badge'),
      tableBody  : document.querySelector('.rdf-viewer section#prefixes .prefix-table tbody'),
      rowTemplate: document.querySelector('.rdf-viewer template#prefix-row'),
    },
    statements: {
      badge      : document.querySelector('.rdf-viewer section#statements .badge'),
      tableBody  : document.querySelector('.rdf-viewer section#statements .entity-table tbody'),
      rowTemplate: document.querySelector('.rdf-viewer template#statement-row'),
    },
  };
  // ui.title.innerText                    = viewModel.title ?? 'An RDF Ontology';
  // ui.description.innerText              = viewModel.description ?? '';
  ui.prefixes.badge.innerText   = Object.entries(viewModel.prefixes).length;
  ui.statements.badge.innerText = viewModel.statements.length;

  // display prefixes
  for (const [prefix, anIri] of Object.entries(viewModel.prefixes)) {
    // console.debug(prefix, '→', iri);
    const 
    entry = document.importNode(ui.prefixes.rowTemplate.content, true),
    ui2 = {
      prefix: entry.querySelector('strong'),
      iri   : entry.querySelector('.entity-iri'),
    };
    ui2.prefix.innerText = prefix;
    ui2.iri.innerText = anIri;
    ui.prefixes.tableBody.append(entry);
  }

  // display statements
  for (let index = 0; index < viewModel.statements.length; index++) {
    const statement = viewModel.statements[index];
    if ([`${qrmm}begin`, `${qrmm}end`].includes(statement.predicate.value))continue;
    // if(['Quad', 'Triple'].includes(statement.subject.termType))continue;

    const 
    entry = document.importNode(ui.statements.rowTemplate.content, true),
    statementUi = {
      prose: entry.querySelector('strong'),
      rdf  : entry.querySelector('span'),
    };
    ui.statements.tableBody.append(entry);

    // ignore predicates used in the dictionary in the background.
    if (![`${qrmm}prose`, `${foaf}name`, `${schema}name`, `${schema}givenName`, `${rdfs}label`].includes(statement.predicate.value)) {
      const prose = viewModel.prose[index];
      if(prose)statementUi.prose.innerText = prose;
    }
    renderStatement(statement, statementUi.rdf, viewModel.prefixes);
  }
}


function renderStatement(statement, parentUi, prefixes) {
    parentUi.innerHTML = `
      <span class="subject entity-iri"></span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
      <span class="predicate entity-iri"></span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
      <span class="object entity-iri"></span>
    `;

    const statementUi = {
      subject  : parentUi.querySelector('.subject'),
      predicate: parentUi.querySelector('.predicate'),
      object   : parentUi.querySelector('.object'),
    };

    if (statement.subject.termType === 'NamedNode') {
      statementUi.subject.innerText = prefixedIri(statement.subject.value, prefixes);
    } else if(['Quad', 'Triple'].includes(statement.subject.termType)) { // triple
      // recursive!
      statementUi.subject.classList.remove('entity-iri');
      statementUi.subject.innerHTML = `
        <span class='triple-term'>
        </span>
      `;
      renderStatement(statement.subject, statementUi.subject.querySelector('span'), prefixes);
    } else { // blank node
      statementUi.subject.innerText = `_:${statement.subject.value}`;
    }
    
    statementUi.predicate.innerText = prefixedIri(statement.predicate.value, prefixes);
    
    if (statement.object.termType === 'NamedNode') {
      statementUi.object.innerText = prefixedIri(statement.object.value, prefixes);
    } else if(statement.object.termType === 'BlankNode') {
      statementUi.object.innerText = `_:${statement.object.value}`;
    } else if(statement.object.termType === 'Literal') {
      statementUi.object.classList.remove('entity-iri');
      statementUi.object.innerText = statement.object.value;
    }
}


/**
 * Selects the language to display HTML templates with.
 * @param {string[]} l10nLangs the languages that are available for the HTML template.
 * @returns {string}
 */
function l10nLang(l10nLangs) {
  const
  userLang     = navigator.language.split('-')[0].toLowerCase(),
  userLangs    = navigator.languages.map(l => l.split('-')[0].toLowerCase()),
  selectedLang = l10nLangs.find(lang => lang === userLang) ?? userLangs.find(uLang => l10nLangs.find(lLang => lLang === uLang)) ?? l10nLangs[0];

  return selectedLang;
}

/**
 * 
 * @param {{ontologyType: string, ?title: string, ?description: string, vann: {prefix: string, iri: string}, prefixes: Object.<string, string>, classes: {?label: string, iri: string, ?description: string}[], objectProperties: {?label: string, iri: string, ?description: string, domain: string[], range: string[]}[], datatypeProperties: {?label: string, iri: string, ?description: string, domain: string[], range: string[]}[]}} viewModel
 * @param {Object.<string, Object.<string, string>>} translations 
 * @param {string} selectedLang 
 */
async function showOwlOntology(viewModel, translations, selectedLang) {
  await loadTemplate('owl-ontology', translations, selectedLang);
  const 
  ui = {
    title      : document.querySelector('.rdf-viewer .header > h1'),
    description: document.querySelector('.rdf-viewer .header > p'),
    vann: {
      all   : document.querySelector('.rdf-viewer #vann'),
      prefix: document.querySelector('.rdf-viewer .vann-prefix'),
      iri   : document.querySelector('.rdf-viewer .vann-iri'),
    },
    prefixes: {
      badge      : document.querySelector('.rdf-viewer section#prefixes .badge'),
      tableBody  : document.querySelector('.rdf-viewer section#prefixes .prefix-table'),
      rowTemplate: document.querySelector('.rdf-viewer template#prefix-row'),
    },
    classes: {
      badge      : document.querySelector('.rdf-viewer section#classes .badge'),
      tableBody  : document.querySelector('.rdf-viewer section#classes .entity-table tbody'),
      rowTemplate: document.querySelector('.rdf-viewer template#class-row'),
    },
    objectProperties: {
      badge      : document.querySelector('.rdf-viewer section#object-properties .badge'),
      tableBody  : document.querySelector('.rdf-viewer section#object-properties .entity-table tbody'),
      rowTemplate: document.querySelector('.rdf-viewer template#object-property-row'),
    },
    datatypeProperties: {
      badge      : document.querySelector('.rdf-viewer section#datatype-properties .badge'),
      tableBody  : document.querySelector('.rdf-viewer section#datatype-properties .entity-table tbody'),
      rowTemplate: document.querySelector('.rdf-viewer template#datatype-property-row'),
    },
    datatypes: {
      badge      : document.querySelector('.rdf-viewer section#datatypes .badge'),
      tableBody  : document.querySelector('.rdf-viewer section#datatypes .entity-table tbody'),
      rowTemplate: document.querySelector('.rdf-viewer template#datatype-row'),
    },
  };
  ui.vann.all.classList.remove('hide');
  ui.title.innerText                    = viewModel.title ?? 'An RDF Ontology'; // TODO i18n/l10n
  ui.description.innerText              = viewModel.description ?? '';
  ui.vann.prefix.innerText              = viewModel.vann.prefix;
  ui.vann.iri.innerText                 = viewModel.vann.iri;
  ui.prefixes.badge.innerText           = Object.entries(viewModel.prefixes).length;
  ui.classes.badge.innerText            = Object.entries(viewModel.classes).length;
  ui.objectProperties.badge.innerText   = Object.entries(viewModel.objectProperties).length;
  ui.datatypeProperties.badge.innerText = Object.entries(viewModel.datatypeProperties).length;
  ui.datatypes.badge.innerText          = Object.entries(viewModel.datatypes).length;

  // console.debug('ui', ui);

  // display prefixes
  for (const [prefix, anIri] of Object.entries(viewModel.prefixes)) {
    // console.debug(prefix, '→', iri);
    const 
    entry = document.importNode(ui.prefixes.rowTemplate.content, true),
    ui2 = {
      prefix: entry.querySelector('strong'),
      iri   : entry.querySelector('.entity-iri'),
    };
    ui2.prefix.innerText = prefix;
    ui2.iri.innerText = anIri;
    ui.prefixes.tableBody.append(entry);
  }

  // display classes, predicates and datatypes
  const uis = [ui.classes, ui.objectProperties, ui.datatypeProperties, ui.datatypes];
  [
    [ui.classes,            viewModel.classes],
    [ui.objectProperties,   viewModel.objectProperties],
    [ui.datatypeProperties, viewModel.datatypeProperties],
    [ui.datatypes,          viewModel.datatypes],
  ].forEach(
    e => {
      const 
      {tableBody, rowTemplate} = e[0],
      entities                 = e[1];

      for (const entity of entities) {
        const 
        entry = document.importNode(rowTemplate.content, true),
        ui2 = {
          label      : entry.querySelector('strong'),
          iri        : entry.querySelector('.entity-iri'),
          description: entry.querySelector('td:nth-child(2)')
        };
        tableBody.append(entry);
        ui2.iri.innerText = prefixedIri(entity.iri, viewModel.prefixes);
        if(entity.label)ui2.label.innerText = entity.label;

        if (entity.description) {
          const descrP = document.createElement('p');
          descrP.innerText = entity.description;
          ui2.description.append(descrP);
        }

        // predicate?
        if (entity.domain && (entity.domain.length > 0 || entity.range.length > 0)) {
          // ui2.description.append(document.createElement('br'));

          // display domains
          if (entity.domain.length > 0) {
            const 
            p = document.createElement('p'),
            title = document.createElement('em');
            title.innerText = `${translations.domain[selectedLang]}: `;
            p.append(title);

            for (const iri of entity.domain) {
              const iriSpan = document.createElement('span');
              iriSpan.classList.add('entity-iri');
              iriSpan.innerText = prefixedIri(iri, viewModel.prefixes);
              p.append(iriSpan);
              p.append(document.createTextNode(' '));
            }
            ui2.description.append(p);
          }

          // display ranges
          if (entity.range.length > 0) {
            const p = document.createElement('p');
            title = document.createElement('em');
            title.innerText = `${translations.range[selectedLang]}: `;
            p.append(title);

            for (const iri of entity.range) {
              const iriSpan = document.createElement('span');
              iriSpan.classList.add('entity-iri');
              iriSpan.innerText = prefixedIri(iri, viewModel.prefixes);
              p.append(iriSpan);
              p.append(document.createTextNode(' '));
            }
            ui2.description.append(p);
          }
          
        }
      }
    }
  );
}

/**
 * 
 * @param {{ontologyType: string, ?title: string, ?description: string, vann: {prefix: string, iri: string}, prefixes: Object.<string, string>, classes: {?label: string, iri: string, ?description: string}[], predicates: {?label: string, iri: string, ?description: string, domain: string[], range: string[]}[], datatypes: {?label: string, iri: string, ?description: string}[]}} viewModel
 * @param {Object.<string, Object.<string, string>>} translations 
 * @param {string} selectedLang 
 */
async function showRdfsOntology(viewModel, translations, selectedLang) {
  await loadTemplate('rdfs-ontology', translations, selectedLang);
  const 
  ui = {
    title      : document.querySelector('.rdf-viewer .header > h1'),
    description: document.querySelector('.rdf-viewer .header > p'),
    vann: {
      all   : document.querySelector('.rdf-viewer #vann'),
      prefix: document.querySelector('.rdf-viewer .vann-prefix'),
      iri   : document.querySelector('.rdf-viewer .vann-iri'),
    },
    prefixes: {
      badge      : document.querySelector('.rdf-viewer section#prefixes .badge'),
      tableBody  : document.querySelector('.rdf-viewer section#prefixes .prefix-table tbody'),
      rowTemplate: document.querySelector('.rdf-viewer template#prefix-row'),
    },
    classes: {
      badge      : document.querySelector('.rdf-viewer section#classes .badge'),
      tableBody  : document.querySelector('.rdf-viewer section#classes .entity-table tbody'),
      rowTemplate: document.querySelector('.rdf-viewer template#class-row'),
    },
    predicates: {
      badge      : document.querySelector('.rdf-viewer section#predicates .badge'),
      tableBody  : document.querySelector('.rdf-viewer section#predicates .entity-table tbody'),
      rowTemplate: document.querySelector('.rdf-viewer template#predicate-row'),
    },
    datatypes: {
      badge      : document.querySelector('.rdf-viewer section#datatypes .badge'),
      tableBody  : document.querySelector('.rdf-viewer section#datatypes .entity-table tbody'),
      rowTemplate: document.querySelector('.rdf-viewer template#datatype-row'),
    }
  };
  ui.vann.all.classList.remove('hide');
  ui.title.innerText            = viewModel.title ?? 'An RDF Ontology'; // TODO i18n/l10n
  ui.description.innerText      = viewModel.description ?? '';
  ui.vann.prefix.innerText      = viewModel.vann.prefix;
  ui.vann.iri.innerText         = viewModel.vann.iri;
  ui.prefixes.badge.innerText   = Object.entries(viewModel.prefixes).length;
  ui.classes.badge.innerText    = Object.entries(viewModel.classes).length;
  ui.predicates.badge.innerText = Object.entries(viewModel.predicates).length;
  ui.datatypes.badge.innerText  = Object.entries(viewModel.datatypes).length;

  // console.debug('ui', ui);

  // display prefixes
  for (const [prefix, anIri] of Object.entries(viewModel.prefixes)) {
    // console.debug(prefix, '→', iri);
    const 
    entry = document.importNode(ui.prefixes.rowTemplate.content, true),
    ui2 = {
      prefix: entry.querySelector('strong'),
      iri   : entry.querySelector('.entity-iri'),
    };
    ui2.prefix.innerText = prefix;
    ui2.iri.innerText = anIri;
    ui.prefixes.tableBody.append(entry);
  }

  // display classes, predicates and datatypes
  [
    [ui.classes,    viewModel.classes], 
    [ui.predicates, viewModel.predicates], 
    [ui.datatypes,  viewModel.datatypes],
  ].forEach(
    e => {
      const 
      {tableBody, rowTemplate} = e[0],
      entities                 = e[1];

      for (const entity of entities) {
        const 
        entry = document.importNode(rowTemplate.content, true),
        ui2 = {
          label      : entry.querySelector('strong'),
          iri        : entry.querySelector('.entity-iri'),
          description: entry.querySelector('td:nth-child(2)')
        };
        tableBody.append(entry);
        ui2.iri.innerText = prefixedIri(entity.iri, viewModel.prefixes);
        if(entity.label)ui2.label.innerText = entity.label;

        if (entity.description) {
          const descrP = document.createElement('p');
          descrP.innerText = entity.description;
          ui2.description.append(descrP);
        }

        // predicate?
        if (entity.domain && (entity.domain.length > 0 || entity.range.length > 0)) {
          // ui2.description.append(document.createElement('br'));

          // display domains
          if (entity.domain.length > 0) {
            const 
            p = document.createElement('p'),
            title = document.createElement('em');
            title.innerText = `${translations.domain[selectedLang]}: `;
            p.append(title);

            for (const iri of entity.domain) {
              const iriSpan = document.createElement('span');
              iriSpan.classList.add('entity-iri');
              iriSpan.innerText = prefixedIri(iri, viewModel.prefixes);
              p.append(iriSpan);
              p.append(document.createTextNode(' '));
            }
            ui2.description.append(p);
          }

          // display ranges
          if (entity.range.length > 0) {
            const p = document.createElement('p');
            title = document.createElement('em');
            title.innerText = `${translations.range[selectedLang]}: `;
            p.append(title);

            for (const iri of entity.range) {
              const iriSpan = document.createElement('span');
              iriSpan.classList.add('entity-iri');
              iriSpan.innerText = prefixedIri(iri, viewModel.prefixes);
              p.append(iriSpan);
              p.append(document.createTextNode(' '));
            }
            ui2.description.append(p);
          }
          
        }
      }
    }
  );
}

/**
 * Is the browser tab showing RDF?
 * @param {string} contentType 
 * @returns {boolean}
 * @throws {TypeError}
 */
function isRdf(contentType) {
  // validate args
  if(!isString(contentType))throw new TypeError('not a content type');

  return (
    ['text/turtle', 'application/trig', 'application/n-triples', 'application/n-quads'].find(
      rdfContentType => contentType?.includes(rdfContentType)
    ) ? true : false
  );
}


/**
 * 
 * @param {string} iri 
 * @param {Object.<string, string>} prefixes 
 * @return {string}
 */
function prefixedIri(iri, prefixes) {
  for (const [prefix, prefixIri] of Object.entries(prefixes)) {
    if (iri.startsWith(prefixIri)) {
      return `${prefix}:${iri.substring(prefixIri.length)}`;
    }
  }
  return iri;
}



/**
 * Is the response from the service worker OK?
 * @param {Object} response 
 * @returns {boolean}
 * @throws {TypeError}
 */
function ok(response) {
  // validate args
  if(!isPlainObject(response))throw new TypeError('not a js object');

  // console.debug(`status code`, response.status?.code);
  // console.debug(`response.status?.code === 200`, response.status?.code === 200);

  return response.status?.code === 200;
}


/**
 * Is the arg a string?
 * @param {*} val 
 * @returns {boolean}
 */
function isString(val) {
  return typeof val === 'string';
}

/**
 * Is the arg a js object?
 * @param {*} val 
 * @returns {boolean}
 */
function isPlainObject(val) {
  return Object.prototype.toString.call(val) === '[object Object]';
}

