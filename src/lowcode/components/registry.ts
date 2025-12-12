import type { ComponentMeta } from '../types';
import Button from './ui/Button';
import ButtonMeta from './ui/Button/meta';
import Input from './ui/Input';
import InputMeta from './ui/Input/meta';
import DatePicker from './ui/DatePicker';
import DatePickerMeta from './ui/DatePicker/meta';
import RadioGroup from './ui/RadioGroup';
import RadioGroupMeta from './ui/RadioGroup/meta';
import Select from './ui/Select';
import SelectMeta from './ui/Select/meta';

export const componentMap: Record<string, any> = {
  Button,
  Input,
  DatePicker,
  RadioGroup,
  Select,
};

export const metaMap: Record<string, ComponentMeta> = {
  Button: ButtonMeta,
  Input: InputMeta,
  DatePicker: DatePickerMeta,
  RadioGroup: RadioGroupMeta,
  Select: SelectMeta,
};

export function registerComponent(
  name: string,
  impl: any,
  meta: ComponentMeta
) {
  componentMap[name] = impl;
  metaMap[name] = meta;
}
