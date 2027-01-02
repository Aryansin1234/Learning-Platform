import { useState } from 'react';
import * as Select from '@radix-ui/react-select';
import * as Popover from '@radix-ui/react-popover';
import { DayPicker } from 'react-day-picker';
import 'react-day-picker/style.css';
import { CheckIcon } from './Icons.jsx';
import { GlyphIcon } from './glyphs.jsx';
import { localDate } from '../lib/study.js';

export function GoalSelect({ id, label, value, options, onChange }) {
  return (
    <div className="today-goal-field">
      <label htmlFor={id}>{label}</label>
      <Select.Root value={value} onValueChange={onChange}>
        <Select.Trigger id={id} className="goal-select-trigger" aria-label={label}>
          <Select.Value />
          <Select.Icon><GlyphIcon d="m6 9 6 6 6-6" size={16} /></Select.Icon>
        </Select.Trigger>
        <Select.Portal>
          <Select.Content className="goal-select-menu" position="popper" sideOffset={6} collisionPadding={16}>
            <Select.ScrollUpButton className="goal-select-scroll"><GlyphIcon d="m6 15 6-6 6 6" size={14} /></Select.ScrollUpButton>
            <Select.Viewport>
              {options.map((option) => (
                <Select.Item key={option.id} value={option.id} className="goal-select-option">
                  <Select.ItemText>{option.title}</Select.ItemText>
                  <Select.ItemIndicator><CheckIcon width={16} height={16} aria-hidden="true" /></Select.ItemIndicator>
                </Select.Item>
              ))}
            </Select.Viewport>
            <Select.ScrollDownButton className="goal-select-scroll"><GlyphIcon d="m6 9 6 6 6-6" size={14} /></Select.ScrollDownButton>
          </Select.Content>
        </Select.Portal>
      </Select.Root>
    </div>
  );
}

export function GoalDatePicker({ value, today, onChange }) {
  const [open, setOpen] = useState(false);
  const selected = value ? new Date(`${value}T00:00:00`) : undefined;
  return (
    <div className="today-goal-field">
      <label htmlFor="study-date">Target date <span className="muted">(optional)</span></label>
      <Popover.Root open={open} onOpenChange={setOpen}>
        <Popover.Trigger id="study-date" className="goal-select-trigger" aria-label="Target date (optional)">
          <span>{selected ? selected.toLocaleDateString([], { day: 'numeric', month: 'short', year: 'numeric' }) : 'No target date'}</span>
          <GlyphIcon d="M8 3v4M16 3v4M4 9h16M4 5h16v16H4z" size={17} />
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Content className="goal-date-menu" sideOffset={6} collisionPadding={12} align="end" aria-label="Choose target date">
            <DayPicker
              mode="single"
              className="goal-calendar"
              selected={selected}
              defaultMonth={selected || new Date(`${today}T00:00:00`)}
              startMonth={new Date(`${today}T00:00:00`)}
              disabled={{ before: new Date(`${today}T00:00:00`) }}
              onSelect={(date) => { onChange(date ? localDate(date.getTime()) : ''); setOpen(false); }}
            />
            <div className="goal-calendar-footer">
              <button className="btn btn-sm" type="button" onClick={() => { onChange(''); setOpen(false); }}>Clear date</button>
              <Popover.Close className="btn btn-sm" type="button">Close</Popover.Close>
            </div>
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>
    </div>
  );
}