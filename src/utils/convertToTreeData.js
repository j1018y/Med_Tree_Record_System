// src/utils/convertToTreeData.js

export const convertToTreeData = (jsonData) => {
  const { members, relationships } = jsonData;
  if (!members || members.length === 0) return null;

  const membersById = Object.fromEntries(members.map(m => [m.id, m]));
  const childrenMap = {};

  relationships.forEach(({ type, from, to }) => {
    if (type === 'parent') {
      if (!childrenMap[from]) childrenMap[from] = [];
      childrenMap[from].push(to);
    }
  });

  const allChildren = new Set(relationships.filter(r => r.type === 'parent').map(r => r.to));
  const rootCandidates = members.filter(m => !allChildren.has(m.id));

  const buildTree = (id) => {
    const member = membersById[id];
    if (!member) return null;
    return {
      name: member.name,
      attributes: {
        gender: member.gender,
        birthYear: member.birthYear,
        note: member.note
      },
      children: (childrenMap[id] || []).map(buildTree).filter(Boolean)
    };
  };

  return rootCandidates.map(root => buildTree(root.id)).filter(Boolean);
};
