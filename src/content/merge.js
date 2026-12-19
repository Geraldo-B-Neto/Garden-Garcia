/**
 * Mescla o conteúdo remoto (CMS) com o local, sem perder o que já existe.
 *
 * Regras, por coleção:
 * - Itens são casados pela chave (slug, id ou pergunta).
 * - Item que existe nos dois: os campos preenchidos no CMS substituem os locais;
 *   campos vazios no CMS (null, '' ou lista vazia) mantêm o valor local, inclusive a foto.
 * - Item que só existe no CMS: é adicionado no fim da lista.
 * - Item com `active: false` no CMS: sai do site (forma de "despublicar" um item local).
 */

const COLLECTION_KEYS = {
  services: 'slug',
  catalogCategories: 'id',
  catalogItems: 'id',
  testimonials: 'id',
  faq: 'q',
  posts: 'id',
};

const isEmpty = (value) =>
  value === null || value === undefined || value === '' || (Array.isArray(value) && value.length === 0);

function mergeItem(localItem, remoteItem) {
  const merged = { ...localItem };
  Object.entries(remoteItem).forEach(([field, value]) => {
    if (!isEmpty(value)) merged[field] = value;
  });
  return merged;
}

function mergeCollection(localList = [], remoteList, key) {
  if (!Array.isArray(remoteList) || remoteList.length === 0) return localList;

  const remoteByKey = new Map(remoteList.filter((item) => item && item[key]).map((item) => [item[key], item]));
  const usedKeys = new Set();

  const merged = localList.map((item) => {
    const remote = remoteByKey.get(item[key]);
    if (!remote) return item;
    usedKeys.add(item[key]);
    return mergeItem(item, remote);
  });

  remoteByKey.forEach((remote, k) => {
    if (!usedKeys.has(k)) merged.push(remote);
  });

  return merged.filter((item) => item.active !== false);
}

export function mergeContent(local, remote) {
  if (!remote) return local;
  const result = { ...local };
  Object.entries(COLLECTION_KEYS).forEach(([collection, key]) => {
    result[collection] = mergeCollection(local[collection], remote[collection], key);
  });
  return result;
}
