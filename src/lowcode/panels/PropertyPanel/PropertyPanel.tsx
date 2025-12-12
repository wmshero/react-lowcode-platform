import React from 'react';
import { useLowcodeStore } from '../../store';
import { metaMap } from '../../components/registry';
import TextControl from './controls/TextControl';
import NumberControl from './controls/NumberControl';
import SelectControl from './controls/SelectControl';
import OptionsEditor from './controls/OptionsEditor';

export const PropertyPanel: React.FC = () => {
  const selectedId = useLowcodeStore((s) => s.selectedId);
  const getComponentById = useLowcodeStore((s) => s.getComponentById);
  const updateProps = useLowcodeStore((s) => s.updateProps);

  if (!selectedId) return <div style={{ padding: 12 }}>未选择组件</div>;

  const comp = getComponentById(selectedId);
  if (!comp) return <div style={{ padding: 12 }}>组件不存在</div>;

  const meta = metaMap[comp.type];

  const renderProp = (propName: string, schema: any) => {
    const value = comp.props?.[propName];
    switch (schema.type) {
      case 'string': {
        // Special-case select/radio value when options provided
        if (
          (propName === 'value' || propName === 'selected') &&
          Array.isArray(comp.props?.options)
        ) {
          return (
            <SelectControl
              key={propName}
              label={propName}
              value={value}
              options={comp.props.options}
              onChange={(v) => updateProps(comp.id, { [propName]: v })}
            />
          );
        }
        return (
          <TextControl
            key={propName}
            label={propName}
            value={value}
            onChange={(v) => updateProps(comp.id, { [propName]: v })}
          />
        );
      }
      case 'number': {
        return (
          <NumberControl
            key={propName}
            label={propName}
            value={value}
            onChange={(v) => updateProps(comp.id, { [propName]: v })}
          />
        );
      }
      case 'array': {
        const isOptions =
          propName === 'options' ||
          (Array.isArray(value) &&
            value.every(
              (it: any) =>
                it &&
                typeof it.label === 'string' &&
                typeof it.value === 'string'
            ));
        if (isOptions) {
          return (
            <OptionsEditor
              key={propName}
              label={propName}
              value={value || schema.default || []}
              onChange={(opts) => updateProps(comp.id, { [propName]: opts })}
            />
          );
        }
        return (
          <TextControl
            key={propName}
            label={propName}
            value={JSON.stringify(value || schema.default || [])}
            onChange={(v) => {
              try {
                const parsed = JSON.parse(v);
                updateProps(comp.id, { [propName]: parsed });
              } catch (err) {}
            }}
          />
        );
      }
      case 'object':
      default: {
        return (
          <TextControl
            key={propName}
            label={propName}
            value={JSON.stringify(value ?? schema.default ?? {})}
            onChange={(v) => {
              try {
                const parsed = JSON.parse(v);
                updateProps(comp.id, { [propName]: parsed });
              } catch (err) {}
            }}
          />
        );
      }
    }
  };

  return (
    <div style={{ padding: 12 }}>
      <h4 style={{ marginTop: 0 }}>{meta?.displayName || comp.type} 属性</h4>
      {meta &&
        Object.entries(meta.propsSchema).map(([propName, schema]) =>
          renderProp(propName, schema)
        )}
    </div>
  );
};

export default PropertyPanel;
