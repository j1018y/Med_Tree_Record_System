import React from 'react';
import Tree from 'react-d3-tree';

export const convertToTreeData = (jsonData) => {
  const { members, relationships } = jsonData;
  if (!members || members.length === 0) return null;

  const membersById = Object.fromEntries(
    members.map((m) => [m.id, { ...m, children: [] }])
  );

  const unionNodes = {};
  const memberInUnion = new Map();

  // 1. 建立夫妻 union nodes
  relationships.forEach(({ type, from, to }) => {
    if (type === 'married') {
      const key = [from, to].sort().join('_');
      if (unionNodes[key]) return;

      const spouse1 = membersById[from];
      const spouse2 = membersById[to];
      if (!spouse1 || !spouse2) return;

      const unionId = `union_${key}`;
      const unionNode = {
        id: unionId,
        name: `${spouse1.name} & ${spouse2.name}`,
        attributes: {
          [spouse1.name]: `(${spouse1.gender}, ${spouse1.birthYear ?? 'N/A'}, ${spouse1.note || ''})`,
          [spouse2.name]: `(${spouse2.gender}, ${spouse2.birthYear ?? 'N/A'}, ${spouse2.note || ''})`
        },
        children: []
      };

      unionNodes[key] = unionNode;
      membersById[unionId] = unionNode;

      memberInUnion.set(from, unionId);
      memberInUnion.set(to, unionId);
    }
  });

  // 2. 建立 memberId → unionId 的「被取代對映」
  const memberReplacedByUnion = new Map();
  memberInUnion.forEach((unionId, memberId) => {
    memberReplacedByUnion.set(memberId, unionId);
  });

  // 3. 處理 parent → child（優先使用 union node）
  const hasParent = new Set();
  relationships.forEach(({ type, from, to }) => {
    if (type === 'parent' && membersById[from] && membersById[to]) {
      const fromUnionId = memberInUnion.get(from);
      const toUnionId = memberReplacedByUnion.get(to);
      const actualTo = membersById[toUnionId] || membersById[to];

      if (fromUnionId) {
        const unionNode = membersById[fromUnionId];
        if (unionNode && !unionNode.children.some(child => child.id === actualTo.id)) {
          unionNode.children.push(actualTo);
          hasParent.add(to);
          if (toUnionId) hasParent.add(toUnionId);
        }
      } else {
        if (!membersById[from].children.some(child => child.id === actualTo.id)) {
          membersById[from].children.push(actualTo);
          hasParent.add(to);
          if (toUnionId) hasParent.add(toUnionId);
        }
      }
    }
  });

  // 4. union node 自己不能是 child，找出真正 root 候選
  const unionChildrenIds = new Set();
  Object.values(unionNodes).forEach(union => {
    (union.children || []).forEach(child => unionChildrenIds.add(child.id));
  });

  const rootCandidates = [
    ...Object.values(unionNodes).filter(union =>
      !unionChildrenIds.has(union.id)
    ),
    ...members
      .filter(m => !hasParent.has(m.id) && !memberInUnion.has(m.id))
      .map(m => membersById[m.id])
  ];

  if (rootCandidates.length === 0 && members.length > 0) {
    rootCandidates.push(membersById[members[0].id]);
  }

  // 5. 遞迴轉換為 react-d3-tree 格式
  const convertNode = (node, visited = new Set()) => {
    if (!node || visited.has(node.id)) return null;
    visited.add(node.id);
    return {
      name: node.name,
      attributes: node.attributes || {
        gender: node.gender || 'N/A',
        birthYear: node.birthYear ?? 'N/A',
        note: node.note ?? ''
      },
      children: (node.children || [])
        .map(child => convertNode(child, visited))
        .filter(Boolean)
    };
  };

  return rootCandidates.map(n => convertNode(n)).filter(Boolean);
};


const FamilyTree = ({ familyData }) => {
  if (!familyData) return <div>請先輸入家庭資訊產生家系圖。</div>;

  const treeData = convertToTreeData(familyData);

  if (!treeData || treeData.length === 0) {
    return <div>⚠️ 無法解析有效的家庭結構，請確認資料格式與 parent 關係。</div>;
  }

  return (
    <div style={{ width: '100%', height: '600px' }}>
      <Tree
        data={treeData}
        orientation="vertical"
        translate={{ x: 400, y: 50 }}
        nodeSize={{ x: 200, y: 150 }}
        zoomable
        collapsible
      />
    </div>
  );
};

export default FamilyTree;
