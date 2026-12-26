import { useLayoutEffect, useRef } from 'react';
import type {
  ButtonHTMLAttributes,
  ElementType,
  HTMLAttributes,
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
} from 'react';

function classes(...values: Array<string | undefined | false>) {
  return values.filter(Boolean).join(' ');
}

export type DeepModuleLayoutProps = HTMLAttributes<HTMLDivElement>;

export function DeepModuleLayout({ children, className, ...props }: DeepModuleLayoutProps) {
  return <div className={classes('deep-module-layout', className)} {...props}>{children}</div>;
}

export interface DeepModulePaneProps {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  variant: 'primary' | 'secondary';
  [key: string]: unknown;
}

export function DeepModulePane({
  as: Component = 'div',
  children,
  className,
  variant,
  ...props
}: DeepModulePaneProps) {
  return (
    <Component
      className={classes('deep-module-pane', `deep-module-pane--${variant}`, className)}
      {...props}
    >
      {children}
    </Component>
  );
}

export interface DeepModuleSectionProps {
  id: string;
  title: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  hideHeader?: boolean;
}

/** A heading with its contents. It is part of the page, not a box on top of it. */
export function DeepModuleSection({
  id,
  title,
  action,
  children,
  className,
  hideHeader = false,
}: DeepModuleSectionProps) {
  return (
    <section
      aria-labelledby={`${id}-title`}
      className={classes('deep-module-section', 'overview-card', className)}
    >
      {hideHeader ? (
        <h2 id={`${id}-title`} className="sr-only">{title}</h2>
      ) : (
        <div className="deep-module-section__header overview-card__header">
          <h2 id={`${id}-title`} className="deep-module-section__title overview-card__title">{title}</h2>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

export type DeepModuleTableProps = HTMLAttributes<HTMLTableElement> & {
  emptyState?: ReactNode;
  emptyColSpan?: number;
};

export function DeepModuleTable({
  className,
  children,
  emptyState,
  emptyColSpan = 1,
  ...props
}: DeepModuleTableProps) {
  const tableRef = useRef<HTMLTableElement>(null);

  // On a narrow panel each row stacks, and every value shows its column name beside it.
  // The explicit roles keep it a table for screen readers once the CSS stops laying it out as one.
  useLayoutEffect(() => {
    const table = tableRef.current;
    if (!table) return;
    const names = Array.from(table.querySelectorAll('thead th'), (cell: Element) => cell.textContent ?? '');
    table.classList.toggle('deep-module-table--stacks', names.length > 2);
    if (names.length <= 2) return;
    table.setAttribute('role', 'table');
    table.querySelectorAll('tbody tr').forEach((row) => {
      row.setAttribute('role', 'row');
      Array.from(row.children).forEach((cell: Element, index) => {
        cell.setAttribute('role', 'cell');
        cell.setAttribute('data-label', names[index] ?? '');
      });
    });
  });

  return (
    <div className="deep-module-table-fit">
      <table ref={tableRef} className={classes('deep-module-table', className)} {...props}>
        {emptyState ? (
          <tbody>
            <tr>
              <td className="deep-module-table__empty" colSpan={emptyColSpan}>{emptyState}</td>
            </tr>
          </tbody>
        ) : children}
      </table>
    </div>
  );
}

export function DeepModuleRecordRow({
  as: Component = 'li',
  className,
  children,
  ...props
}: {
  as?: ElementType;
  className?: string;
  children: ReactNode;
  [key: string]: unknown;
}) {
  return <Component className={classes('deep-module-record-row', className)} {...props}>{children}</Component>;
}

export type DeepModuleButtonVariant = 'primary' | 'secondary' | 'text' | 'icon';

export function DeepModuleButton({
  className,
  variant = 'secondary',
  type = 'button',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: DeepModuleButtonVariant }) {
  return (
    <button
      type={type}
      className={classes('deep-module-button', `deep-module-button--${variant}`, className)}
      {...props}
    />
  );
}

export interface DeepModuleFieldProps {
  id: string;
  label: string;
  description?: ReactNode;
  error?: ReactNode;
  children: ReactNode;
  className?: string;
  labelClassName?: string;
}

export function DeepModuleField({
  id,
  label,
  description,
  error,
  children,
  className,
  labelClassName,
}: DeepModuleFieldProps) {
  const descriptionId = description ? `${id}-description` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  return (
    <div className={classes('deep-module-field', className)}>
      <label className={classes('deep-module-field__label', labelClassName)} htmlFor={id}>{label}</label>
      {children}
      {description ? <p id={descriptionId} className="deep-module-field__description">{description}</p> : null}
      {error ? <p id={errorId} className="deep-module-field__error" role="alert">{error}</p> : null}
    </div>
  );
}

export function DeepModuleInput({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={classes('deep-module-control', className)} {...props} />;
}

export function DeepModuleSelect({ className, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select className={classes('deep-module-control', className)} {...props} />;
}
