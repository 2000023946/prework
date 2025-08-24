import { createClient } from '@supabase/supabase-js';

const URL = 'https://pyqhwqyzqjxkefnselks.supabase.co';
const API_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InB5cWh3cXl6cWp4a2VmbnNlbGtzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU5Nzk0MjksImV4cCI6MjA3MTU1NTQyOX0.4ujC0NJOEyV-WkcMffZO3R5MqOxzoa43WA0d02KheFo';

export const supabase = createClient(URL, API_KEY);
