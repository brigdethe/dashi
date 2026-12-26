import type {
  OverviewEmployee,
  PastStay,
  PersonalDetail,
} from './types';
import { DeepModuleSection } from '../../DeepModulePrimitives';

/** Whose record this is. */
export function GuestHeading({ employee }: { employee: OverviewEmployee }) {
  return (
   <div className="overview-profile-summary flex min-w-0 flex-row-reverse items-center justify-end gap-3">
     <div className="min-w-0">
       <p className="text-lg font-semibold tracking-[-0.02em] text-[#111111] dark:text-[#F9FAFB]">
         {employee.name}
       </p>
       <p className="beacon-type-supporting mt-0.5 text-[#5F6368] dark:text-[#AEB6C3]">
         {employee.role} · {employee.department}
       </p>
       <div className="beacon-type-metadata overview-profile-meta mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1">
         <span className="font-semibold text-[#222222] dark:text-[#F3F4F6]">
           {employee.employeeNumber}
         </span>
         <span className="inline-flex items-center gap-1.5 font-medium text-[#16794A] dark:text-[#86EFAC]">
           {employee.status}
           <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
         </span>
       </div>
     </div>
     <img
       src={employee.avatarUrl}
       alt=""
       className="h-11 w-11 shrink-0 rounded-full object-cover"
     />
   </div>
  );
}

export function EmployeeProfileSection({
  employee,
  personalDetails,
  pastStays,
}: {
  employee: OverviewEmployee;
  personalDetails: PersonalDetail[];
  pastStays: PastStay[];
}) {
  const personalDetailPriority = new Map([
    ['email', 0],
    ['phone', 1],
    ['address', 2],
    ['date-of-birth', 3],
  ]);
  const orderedPersonalDetails = [...personalDetails].sort(
    (left, right) =>
      (personalDetailPriority.get(left.id) ?? Number.MAX_SAFE_INTEGER) -
      (personalDetailPriority.get(right.id) ?? Number.MAX_SAFE_INTEGER),
  );
  const profileFacts = [
    { id: 'arrives', label: 'Arrived', value: employee.arrives },
    { id: 'leaves', label: 'Leaves', value: employee.leaves },
    { id: 'nights', label: 'Nights', value: employee.nights },
    { id: 'adults', label: 'Adults', value: employee.adults },
    ...orderedPersonalDetails,
  ];

  return (
    <DeepModuleSection
      id="employee-profile"
      title="Stay details"
    >
      <dl className="overview-profile-facts divide-y divide-[#D1D5DB] dark:divide-white/20">
        {profileFacts.map(({ id, label, value, isMissing }) => (
          <div key={id} className="beacon-type-primary-content grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-2.5">
            <dt className="text-[#737373] dark:text-[#9CA3AF]">{label}</dt>
            <dd
              className={`max-w-[14rem] break-words text-right font-medium ${
                isMissing
                  ? 'text-[#8A8A8A] dark:text-[#9CA3AF]'
                  : 'text-[#222222] dark:text-[#E5E7EB]'
              }`}
            >
              {value}
            </dd>
          </div>
        ))}
        <div className="beacon-type-primary-content grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4 py-3.5">
          <dt className="pt-0.5 text-[#737373] dark:text-[#9CA3AF]">Past stays</dt>
          <dd className="max-w-[16rem] text-right">
            <ul className="space-y-2.5">
              {pastStays.map((entry) => (
                <li key={entry.id}>
                  <span className="block min-w-0">
                    <span className="block font-semibold text-[#222222] dark:text-[#F3F4F6]">
                      {entry.room}
                    </span>
                    <span className="beacon-type-supporting mt-0.5 block leading-snug text-[#737373] dark:text-[#9CA3AF]">
                      {entry.nights} {entry.year} · {entry.paid}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </dd>
        </div>
        <div className="beacon-type-primary-content grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-2.5">
          <dt className="text-[#737373] dark:text-[#9CA3AF]">Booked through</dt>
          <dd className="max-w-[14rem] text-right font-medium text-[#222222] dark:text-[#E5E7EB]">
            {employee.bookedThrough}
          </dd>
        </div>
      </dl>
    </DeepModuleSection>
  );
}
