const fs = require('fs');
const path = require('path');

const apiDir = path.join(__dirname, '../src/api');
const skipContentTypes = ['home', 'footer'];

function getSchemaPath(contentType) {
  return path.join(apiDir, contentType, 'content-types', contentType, 'schema.json');
}

function getControllerPath(contentType) {
  return path.join(apiDir, contentType, 'controllers', `${contentType}.js`);
}

function generatePopulateConfig(schema) {
  const populate = {};
  
  if (!schema.attributes) return populate;
  
  for (const [fieldName, field] of Object.entries(schema.attributes)) {
    // Media fields
    if (field.type === 'media') {
      populate[fieldName] = true;
    }
    // Component fields
    else if (field.type === 'component') {
      populate[fieldName] = { populate: {} };
    }
    // Relation fields
    else if (field.type === 'relation') {
      populate[fieldName] = { populate: {} };
    }
    // Dynamic zones
    else if (field.type === 'dynamiczone') {
      populate[fieldName] = { populate: {} };
    }
  }
  
  return populate;
}

function generateControllerCode(contentType, populate) {
  const hasPopulate = Object.keys(populate).length > 0;
  
  if (!hasPopulate) {
    // Simple controller without custom populate
    return `'use strict';

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::${contentType}.${contentType}');
`;
  }
  
  const populateStr = JSON.stringify(populate, null, 6).replace(/^/gm, '    ');
  
  return `'use strict';

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::${contentType}.${contentType}', () => ({
  async find(ctx) {
    ctx.query.populate = ${populateStr};

    return await super.find(ctx);
  },

  async findOne(ctx) {
    ctx.query.populate = ${populateStr};

    return await super.findOne(ctx);
  },
}));
`;
}

function processContentType(contentType) {
  const schemaPath = getSchemaPath(contentType);
  const controllerPath = getControllerPath(contentType);
  
  if (!fs.existsSync(schemaPath)) {
    console.log(`⚠️  Schema not found for ${contentType}`);
    return;
  }
  
  try {
    const schema = JSON.parse(fs.readFileSync(schemaPath, 'utf8'));
    const populate = generatePopulateConfig(schema);
    const controllerCode = generateControllerCode(contentType, populate);
    
    fs.writeFileSync(controllerPath, controllerCode);
    console.log(`✅ Generated controller for ${contentType}`);
  } catch (error) {
    console.error(`❌ Error processing ${contentType}:`, error.message);
  }
}

function main() {
  const contentTypes = fs.readdirSync(apiDir)
    .filter(item => {
      const itemPath = path.join(apiDir, item);
      return fs.statSync(itemPath).isDirectory() && !skipContentTypes.includes(item);
    });
  
  console.log(`Found ${contentTypes.length} content types to process\n`);
  
  contentTypes.forEach(processContentType);
  
  console.log('\n✨ Done!');
}

main();
