import React, { useState } from 'react';
import { Eye, EyeOff, Check, Lock } from 'lucide-react';
import { evaluatePasswordStrength } from '../../utils/passwordStrength';

export function PasswordInput({
  id,
  label,
  value,
  onChange,
  placeholder = 'Minimum 8 characters',
  required = true,
  minLength,
  autoComplete = 'current-password',
  rightLabel = null,
}) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor={id}
          className="block text-[11px] font-mono uppercase tracking-wider text-slate-400"
        >
          {label}
        </label>
        {rightLabel}
      </div>
      <div className="relative group">
        <Lock className="w-4 h-4 text-slate-500 group-focus-within:text-gold-400 transition-colors absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          id={id}
          type={visible ? 'text' : 'password'}
          required={required}
          minLength={minLength}
          autoComplete={autoComplete}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="w-full rounded-xl border border-slate-700/80 bg-void-950/90 pl-9 pr-10 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 transition-all duration-200 focus:outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-500/20 hover:border-slate-600"
        />
        <button
          type="button"
          onClick={() => setVisible((prev) => !prev)}
          aria-label={visible ? 'Hide password' : 'Show password'}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-slate-400 hover:text-gold-300 hover:bg-gold-500/10 transition-all duration-200 cursor-pointer"
        >
          <span
            className={`block transition-transform duration-200 ${
              visible ? 'scale-110 text-emerald-400' : 'scale-100'
            }`}
          >
            {visible ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </span>
        </button>
      </div>
    </div>
  );
}

export function PasswordStrengthMeter({ password = '' }) {
  const strength = evaluatePasswordStrength(password);
  if (!password) return null;

  return (
    <div className="p-3 rounded-xl bg-void-950/80 border border-slate-800/80 space-y-2">
      <div className="flex items-center justify-between text-[11px] font-mono">
        <span className="text-slate-400 uppercase tracking-wider">Seal Strength</span>
        <span className={`font-bold ${strength.textClass}`}>{strength.label}</span>
      </div>
      <div className="grid grid-cols-4 gap-1.5">
        {[1, 2, 3, 4].map((step) => (
          <div
            key={step}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              strength.score >= step ? strength.colorClass : 'bg-slate-800'
            }`}
          />
        ))}
      </div>
      <div className="grid grid-cols-2 gap-1 pt-0.5 text-[10px] font-mono">
        {[
          { ok: strength.checks.length, label: '8+ characters' },
          { ok: strength.checks.upper && strength.checks.lower, label: 'Upper & lowercase' },
          { ok: strength.checks.number, label: 'Numeric glyph' },
          { ok: strength.checks.symbol, label: 'Special rune symbol' },
        ].map((rule) => (
          <span
            key={rule.label}
            className={`inline-flex items-center gap-1 ${
              rule.ok ? 'text-emerald-400' : 'text-slate-500'
            }`}
          >
            <Check className={`w-3 h-3 ${rule.ok ? 'opacity-100' : 'opacity-30'}`} />
            {rule.label}
          </span>
        ))}
      </div>
    </div>
  );
}
