import { useState } from 'react'
import { useOptions } from '../../data/queries'
import type { NoticeFilters, ScopeFilter } from '../../rules/filter'
import Chip from '../ui/Chip'

type Props = {
  filters: NoticeFilters
  onChange: (patch: Partial<NoticeFilters>) => void
  /** 분류된 공지가 없으면 분야 필터를 숨긴다. */
  showCategories: boolean
}

const SCOPES: { value: ScopeFilter; label: string }[] = [
  { value: 'all', label: '전체' },
  { value: 'campus', label: '교내' },
  { value: 'external', label: '외부' },
]

export default function NoticeToolbar({ filters, onChange, showCategories }: Props) {
  const { keywords } = useOptions()
  const [open, setOpen] = useState(false)
  const activeCount =
    filters.categories.length + Number(filters.hideRestricted) + Number(filters.showClosed)

  const toggleCategory = (c: string) =>
    onChange({
      categories: filters.categories.includes(c)
        ? filters.categories.filter((x) => x !== c)
        : [...filters.categories, c],
    })

  return (
    <div className="flex flex-col gap-2">
      <input
        type="search"
        value={filters.query}
        onChange={(e) => onChange({ query: e.target.value })}
        placeholder="공지 검색"
        aria-label="공지 검색"
        className="h-12 rounded-md border border-line-strong px-3 text-body placeholder:text-text-sub"
      />

      <div className="flex items-center gap-[18px]">
        <div role="radiogroup" aria-label="대상 범위" className="flex gap-[18px]">
          {SCOPES.map((s) => {
            const selected = filters.scope === s.value
            return (
              <button
                key={s.value}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => onChange({ scope: s.value })}
                className={`border-b-2 py-2 text-body ${
                  selected ? 'border-text font-bold' : 'border-transparent text-text-sub'
                }`}
              >
                {s.label}
              </button>
            )
          })}
        </div>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="notice-filter-panel"
          onClick={() => setOpen((v) => !v)}
          className={`ml-auto py-2 text-body ${activeCount ? 'font-bold' : ''}`}
        >
          필터{activeCount > 0 && ` ${activeCount}`}
        </button>
        <button
          type="button"
          onClick={() => onChange({ sort: filters.sort === 'deadline' ? 'latest' : 'deadline' })}
          className="text-body"
          aria-label={`정렬 바꾸기, 지금은 ${filters.sort === 'deadline' ? '마감순' : '최신순'}`}
        >
          {filters.sort === 'deadline' ? '마감순' : '최신순'}
        </button>
      </div>

      {open && (
        <div id="notice-filter-panel" className="flex flex-col gap-4 rounded-lg bg-fill p-4">
          {showCategories && (
            <fieldset>
              <legend className="mb-2 text-body font-medium">분야</legend>
              <div className="flex flex-wrap gap-2">
                {keywords.map((k) => (
                  <Chip
                    key={k}
                    label={k}
                    selected={filters.categories.includes(k)}
                    onClick={() => toggleCategory(k)}
                  />
                ))}
              </div>
            </fieldset>
          )}
          <label className="flex items-center gap-2 text-body">
            <input
              type="checkbox"
              checked={filters.hideRestricted}
              onChange={(e) => onChange({ hideRestricted: e.target.checked })}
              className="size-4 accent-primary"
            />
            내 학과·학년이 아닌 공지 숨기기
          </label>
          <label className="flex items-center gap-2 text-body">
            <input
              type="checkbox"
              checked={filters.showClosed}
              onChange={(e) => onChange({ showClosed: e.target.checked })}
              className="size-4 accent-primary"
            />
            마감된 공지도 보기
          </label>
        </div>
      )}
    </div>
  )
}
