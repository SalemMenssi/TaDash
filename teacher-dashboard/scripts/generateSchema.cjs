/* Auto-generates ESM schema, typedefs, and basic validators from root fullSchema.js */
const fs = require('fs');
const path = require('path');

const ROOT_SCHEMA_PATH = path.resolve(__dirname, '..', '..', 'fullSchema.js');
const OUT_DIR = path.resolve(__dirname, '..', 'src', 'schema');

/** Maps schema type strings to JS checks and JSDoc types */
function mapTypeToJs(typeStr) {
  if (!typeStr || typeof typeStr !== 'string') return { jsdoc: 'any', check: 'true' };
  const t = typeStr.trim();
  if (t.startsWith('Enum:')) {
    const m = t.match(/Enum:\s*\[(.*)\]/);
    if (m) {
      const values = m[1]
        .split(',')
        .map((s) => s.trim().replace(/^'|"|\s+|,$/g, '').replace(/'|"/g, ''))
        .filter(Boolean);
      return {
        jsdoc: values.map((v) => `'${v}'`).join(' | ') || 'string',
        check: `(${values.map((v) => `v === '${v}'`).join(' || ') || 'typeof v === "string"'})`,
        enumValues: values,
      };
    }
    return { jsdoc: 'string', check: 'typeof v === "string"' };
  }
  if (t.startsWith('Ref:')) {
    return { jsdoc: 'string', check: 'typeof v === "string"' }; // id string
  }
  if (t.startsWith('[')) {
    // array
    // Extract inner content
    const inner = t.replace(/^\[|\]$/g, '').trim();
    const innerMap = mapTypeToJs(inner);
    return {
      jsdoc: `${innerMap.jsdoc}[]`,
      check: `Array.isArray(v)`,
    };
  }
  if (t === 'String') return { jsdoc: 'string', check: 'typeof v === "string"' };
  if (t === 'Number') return { jsdoc: 'number', check: 'typeof v === "number" && !Number.isNaN(v)' };
  if (t === 'Boolean') return { jsdoc: 'boolean', check: 'typeof v === "boolean"' };
  if (t === 'Date') return { jsdoc: 'string | Date', check: '(v instanceof Date) || (typeof v === "string" && !Number.isNaN(Date.parse(v)))' };
  if (t.startsWith('{')) {
    return { jsdoc: 'object', check: 'v && typeof v === "object"' };
  }
  return { jsdoc: 'any', check: 'true' };
}

function generateTypedefs(name, defObj) {
  const lines = [];
  lines.push('/**');
  lines.push(` * @typedef {Object} ${name}`);
  Object.entries(defObj).forEach(([field, type]) => {
    if (typeof type === 'string') {
      const { jsdoc } = mapTypeToJs(type);
      lines.push(` * @property {${jsdoc}} ${field}`);
    } else if (typeof type === 'object') {
      lines.push(` * @property {object} ${field}`);
    }
  });
  lines.push(' */');
  return lines.join('\n');
}

function generateValidator(name, defObj) {
  const checks = [];
  checks.push(`export function validate${name}(obj) {`);
  checks.push(`  const errors = [];`);
  checks.push(`  if (!obj || typeof obj !== 'object') { errors.push('Value must be an object'); return { valid: false, errors }; }`);
  Object.entries(defObj).forEach(([field, type]) => {
    if (typeof type === 'string') {
      const { check } = mapTypeToJs(type);
      checks.push(`  { const v = obj['${field}']; if (v !== undefined && !(${check})) { errors.push('${field} invalid'); } }`);
    } else if (typeof type === 'object') {
      // Nested object – shallow check only
      checks.push(`  { const v = obj['${field}']; if (v !== undefined && !(v && typeof v === 'object')) { errors.push('${field} must be object'); } }`);
    }
  });
  checks.push(`  return { valid: errors.length === 0, errors };`);
  checks.push('}');
  return checks.join('\n');
}

function run() {
  // Ensure OUT_DIR exists
  fs.mkdirSync(OUT_DIR, { recursive: true });

  // Require the root schema
  // eslint-disable-next-line import/no-commonjs
  const fullSchema = require(ROOT_SCHEMA_PATH);

  // Write ESM schema
  const esm = `export const FullSchema = ${JSON.stringify(fullSchema, null, 2)};\nexport default FullSchema;\n`;
  fs.writeFileSync(path.join(OUT_DIR, 'fullSchema.js'), esm, 'utf-8');

  // Write typedefs
  const typedefs = Object.entries(fullSchema)
    .map(([name, def]) => generateTypedefs(name, def))
    .join('\n\n');
  const typesContent = `${typedefs}\n\nexport {};\n`;
  fs.writeFileSync(path.join(OUT_DIR, 'types.js'), typesContent, 'utf-8');

  // Write validators – only for key entities
  const keyEntities = ['User', 'Course', 'Class', 'Lesson', 'Exercise'];
  const validators = keyEntities
    .filter((k) => fullSchema[k])
    .map((k) => generateValidator(k, fullSchema[k]))
    .join('\n\n');
  const validatorsContent = `${validators}\n`;
  fs.writeFileSync(path.join(OUT_DIR, 'validators.js'), validatorsContent, 'utf-8');
}

run();
