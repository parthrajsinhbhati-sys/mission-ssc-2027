import React, { useState } from 'react';
import { ChevronDown, ChevronRight, GitBranch } from 'lucide-react';
import { MindMapNode } from '../types';

interface MindMapTreeProps {
  root: MindMapNode;
}

const TreeNode: React.FC<{ node: MindMapNode; depth: number }> = ({ node, depth }) => {
  const [expanded, setExpanded] = useState(true);
  const hasChildren = Boolean(node.children && node.children.length > 0);

  return (
    <div className={depth > 0 ? 'ml-4 sm:ml-6 pl-4 border-l border-slate-200' : ''}>
      <button
        type="button"
        onClick={() => hasChildren && setExpanded((e) => !e)}
        className={`w-full text-left rounded-xl border p-3.5 transition-colors flex items-start gap-2.5 ${
          depth === 0
            ? 'bg-[#1D4ED8] border-[#1D4ED8] text-white'
            : depth === 1
            ? 'bg-[#EFF6FF] border-[#BFDBFE] text-[#0F172A] hover:bg-[#DBEAFE]'
            : 'bg-white border-slate-200 text-[#1E293B] hover:bg-slate-50'
        } ${hasChildren ? 'cursor-pointer' : 'cursor-default'}`}
      >
        <span className="mt-0.5 shrink-0">
          {hasChildren ? (
            expanded ? (
              <ChevronDown className="w-4 h-4" />
            ) : (
              <ChevronRight className="w-4 h-4" />
            )
          ) : (
            <GitBranch className="w-4 h-4 text-[#1D4ED8]" />
          )}
        </span>
        <div className="min-w-0">
          <p className={`text-sm font-bold ${depth === 0 ? 'text-white' : 'text-[#0F172A]'}`}>
            {node.label}
          </p>
          {node.detail && (
            <p className={`text-xs mt-0.5 ${depth === 0 ? 'text-blue-100' : 'text-[#475569]'}`}>
              {node.detail}
            </p>
          )}
        </div>
      </button>

      {hasChildren && expanded && (
        <div className="mt-2.5 space-y-2.5">
          {node.children!.map((child) => (
            <TreeNode key={child.id} node={child} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
};

export const MindMapTree: React.FC<MindMapTreeProps> = ({ root }) => {
  return (
    <div className="space-y-3">
      <p className="text-xs text-[#64748B]">
        કોઈપણ શાખા પર ટેપ કરીને તેને ખોલી અથવા બંધ કરી શકો છો.
      </p>
      <TreeNode node={root} depth={0} />
    </div>
  );
};
