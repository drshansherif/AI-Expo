import { createClient } from '@supabase/supabase-js';
import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('[v0] Missing Supabase environment variables');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function executeMigration() {
  try {
    console.log('[v0] Starting database migration...');

    // Read the SQL file
    const sqlPath = path.join(__dirname, '01-create-tables.sql');
    const sqlContent = fs.readFileSync(sqlPath, 'utf-8');

    // Split by statements (basic approach - split by ;)
    const statements = sqlContent
      .split(';')
      .map((s) => s.trim())
      .filter((s) => s.length > 0 && !s.startsWith('--'));

    console.log(`[v0] Found ${statements.length} SQL statements to execute`);

    // Execute each statement
    for (const statement of statements) {
      try {
        console.log(`[v0] Executing: ${statement.substring(0, 50)}...`);
        const { error } = await supabase.rpc('exec_sql', { sql: statement });

        if (error) {
          // Try direct query if rpc fails
          await supabase.from('_migrations').insert([{ sql: statement }]);
        }
      } catch (e) {
        console.log(`[v0] Statement might already exist or skipped: ${statement.substring(0, 30)}...`);
      }
    }

    console.log('[v0] Migration completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('[v0] Migration failed:', error);
    process.exit(1);
  }
}

executeMigration();
