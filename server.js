import express from 'express';
import pojistky from './src/routes/pojistky.js';
import udalosti from './src/routes/udalosti.js';
import swaggerUi from 'swagger-ui-express';
import YAML from 'yaml';
import fs from 'fs';

const app = express();
app.use(express.json());

const swaggerFile = YAML.parse(fs.readFileSync('./swagger.yaml', 'utf8'));
app.use('/api', swaggerUi.serve, swaggerUi.setup(swaggerFile));

app.use('/pojistky', pojistky);
app.use('/udalosti', udalosti);

app.listen(3000, () => console.log('Server running on port 3000'));

