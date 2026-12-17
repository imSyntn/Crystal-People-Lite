ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" REVOKE ALL ON SEQUENCES FROM "anon";

ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" REVOKE ALL ON SEQUENCES FROM "authenticated";

ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" REVOKE ALL ON SEQUENCES FROM "service_role";

ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" REVOKE ALL ON FUNCTIONS FROM "anon";

ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" REVOKE ALL ON FUNCTIONS FROM "authenticated";

ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" REVOKE ALL ON FUNCTIONS FROM "service_role";

ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" REVOKE ALL ON TABLES FROM "anon";

ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" REVOKE ALL ON TABLES FROM "authenticated";

ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" REVOKE ALL ON TABLES FROM "service_role";

CREATE TABLE "public"."employees" (
  "id"         uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "name"       text                     NOT NULL,
  "email"      text                     NOT NULL,
  "department" text                     NOT NULL,
  "created_at" timestamp with time zone NOT NULL DEFAULT now(),
  "role"       text                     NOT NULL DEFAULT 'employee'::text,
  CONSTRAINT "employees_email_key" UNIQUE (email),
  CONSTRAINT "employees_pkey" PRIMARY KEY (id),
  CONSTRAINT "employees_role_check" CHECK ((role = ANY (ARRAY['manager'::text, 'employee'::text])))
);

ALTER TABLE "public"."employees"
  ENABLE ROW LEVEL SECURITY;

CREATE TABLE "public"."reviews" (
  "id"             uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "employee_id"    uuid                     NOT NULL,
  "manager_id"     text                     NOT NULL DEFAULT 'manager'::text,
  "review_month"   date                     NOT NULL,
  "output_quality" integer                  NOT NULL,
  "attendance"     integer                  NOT NULL,
  "teamwork"       integer                  NOT NULL,
  "comment"        text                     NOT NULL,
  "created_at"     timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "reviews_attendance_check" CHECK (((attendance >= 1) AND (attendance <= 5))),
  CONSTRAINT "reviews_output_quality_check" CHECK (((output_quality >= 1) AND (output_quality <= 5))),
  CONSTRAINT "reviews_pkey" PRIMARY KEY (id),
  CONSTRAINT "reviews_teamwork_check" CHECK (((teamwork >= 1) AND (teamwork <= 5))),
  CONSTRAINT "unique_employee_month" UNIQUE (employee_id, review_month)
);

ALTER TABLE "public"."reviews"
  ENABLE ROW LEVEL SECURITY;

ALTER TABLE "public"."reviews"
  ADD CONSTRAINT "reviews_employee_id_fkey" FOREIGN KEY (employee_id) REFERENCES public.employees(id) ON DELETE CASCADE;

CREATE INDEX idx_employees_department ON public.employees USING btree (department);

CREATE INDEX idx_reviews_employee ON public.reviews USING btree (employee_id);

CREATE INDEX idx_reviews_month ON public.reviews USING btree (review_month DESC);

REVOKE ALL ON TABLE "public"."employees" FROM "anon";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."employees" TO "anon";

REVOKE ALL ON TABLE "public"."employees" FROM "authenticated";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."employees" TO "authenticated";

REVOKE ALL ON TABLE "public"."employees" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."employees" TO "postgres";

REVOKE ALL ON TABLE "public"."employees" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."employees" TO "service_role";

REVOKE ALL ON TABLE "public"."reviews" FROM "anon";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."reviews" TO "anon";

REVOKE ALL ON TABLE "public"."reviews" FROM "authenticated";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."reviews" TO "authenticated";

REVOKE ALL ON TABLE "public"."reviews" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."reviews" TO "postgres";

REVOKE ALL ON TABLE "public"."reviews" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."reviews" TO "service_role";

ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLES TO "anon";

ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLES TO "authenticated";

ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLES TO "service_role";

