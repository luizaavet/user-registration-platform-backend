export interface Language {
  name: string;
  proficiency: 'basic' | 'intermediate' | 'fluent' | 'native';
}

export interface EmploymentPeriod {
  start_date: string;
  end_date?: string;
}

export interface NamedEntity {
  name: string;
}
