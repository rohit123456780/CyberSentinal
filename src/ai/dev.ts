import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-alerts-flow.ts';
import '@/ai/flows/suggest-remediation-flow.ts';
import '@/ai/flows/tune-alert-severity-flow.ts';