import React from 'react';

type Option = { label: string; value: string };

type Props = {
  label?: string;
  value?: Option[];
  onChange: (opts: Option[]) => void;
};

export const OptionsEditor: React.FC<Props> = ({
  label,
  value = [],
  onChange,
}) => {
  const opts = value || [];

  const updateAt = (index: number, patch: Partial<Option>) => {
    const next = opts.map((o, i) => (i === index ? { ...o, ...patch } : o));
    onChange(next);
  };

  const add = () =>
    onChange([...opts, { label: '新项', value: `v_${Date.now()}` }]);
  const removeAt = (index: number) =>
    onChange(opts.filter((_, i) => i !== index));

  return (
    <div style={{ marginBottom: 8 }}>
      <label style={{ display: 'block', fontSize: 12, marginBottom: 6 }}>
        {label}
      </label>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {opts.map((o, i) => (
          <div
            key={i}
            style={{ display: 'flex', gap: 8, alignItems: 'center' }}
          >
            <input
              style={{ flex: 1 }}
              value={o.label}
              onChange={(e) => updateAt(i, { label: e.target.value })}
            />
            <input
              style={{ width: 120 }}
              value={o.value}
              onChange={(e) => updateAt(i, { value: e.target.value })}
            />
            <button onClick={() => removeAt(i)} style={{ padding: '4px 8px' }}>
              删除
            </button>
          </div>
        ))}
        <div>
          <button onClick={add} style={{ padding: '6px 10px' }}>
            添加选项
          </button>
        </div>
      </div>
    </div>
  );
};

export default OptionsEditor;
