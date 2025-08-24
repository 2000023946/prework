import { supabase } from '../client'

// Insert
export async function addCreator(creator) {
  const { data, error } = await supabase
    .from('creator')
    .insert([creator])
    .select()
  if (error) console.error(error)
  return data[0]
}

// Fetch all
export async function getCreators() {
  const { data, error } = await supabase
    .from('creator')
    .select('*')
  if (error) console.error(error)
  return data
}

// Update
export async function updateCreator(id, updates) {
  const { data, error } = await supabase
    .from('creator')
    .update(updates)
    .eq('id', id)
    .select()
  if (error) console.error(error)
  return data[0]
}

// Delete
export async function deleteCreator(id) {
  const { data, error } = await supabase
    .from('creator')
    .delete()
    .eq('id', id)
  if (error) console.error(error)
  return data
}
