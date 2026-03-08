-- Seed data for BuildMyCar MVP
-- Uses DO block to reference IDs by variable name

DO $$
DECLARE
  -- Car IDs
  car_supra   uuid;
  car_wrx     uuid;
  car_m3      uuid;

  -- Part IDs
  part_gt35r          uuid;
  part_hks_turbo      uuid;
  part_hks_exhaust    uuid;
  part_tomei_exhaust  uuid;
  part_kw_coilovers   uuid;
  part_brembo_rotors  uuid;
  part_brembo_6pot    uuid;
  part_te37           uuid;
  part_nt03           uuid;
  part_greddy_ic      uuid;
  part_ecutek         uuid;
  part_mhd            uuid;
  part_bilstein       uuid;
  part_brembo_mono    uuid;
  part_rpf1           uuid;

  -- Build IDs
  build_supra_street  uuid;
  build_m3_track      uuid;
  build_wrx_rally     uuid;

BEGIN
  -- ==================== CARS ====================
  INSERT INTO cars (make, model, generation, year, base_power, image_url)
  VALUES ('Toyota', 'Supra', 'A90', 2022, 382, '/images/cars/supra-a90.jpg')
  RETURNING id INTO car_supra;

  INSERT INTO cars (make, model, generation, year, base_power, image_url)
  VALUES ('Subaru', 'WRX STI', 'VA', 2020, 310, '/images/cars/wrx-sti-va.jpg')
  RETURNING id INTO car_wrx;

  INSERT INTO cars (make, model, generation, year, base_power, image_url)
  VALUES ('BMW', 'M3', 'F80', 2018, 425, '/images/cars/bmw-m3-f80.jpg')
  RETURNING id INTO car_m3;

  -- ==================== PARTS ====================
  INSERT INTO parts (name, brand, category, price, hp_gain, weight_delta)
  VALUES ('GT35R Ball Bearing Turbo', 'Garrett', 'TURBO', 2800.00, 180, -2.5)
  RETURNING id INTO part_gt35r;

  INSERT INTO parts (name, brand, category, price, hp_gain, weight_delta)
  VALUES ('GTIII-RS Turbo Kit', 'HKS', 'TURBO', 4200.00, 200, -1.8)
  RETURNING id INTO part_hks_turbo;

  INSERT INTO parts (name, brand, category, price, hp_gain, weight_delta)
  VALUES ('EWG Catback Exhaust', 'HKS', 'EXHAUST', 1400.00, 15, -8.0)
  RETURNING id INTO part_hks_exhaust;

  INSERT INTO parts (name, brand, category, price, hp_gain, weight_delta)
  VALUES ('Titanium Race Exhaust', 'Tomei', 'EXHAUST', 1800.00, 20, -12.0)
  RETURNING id INTO part_tomei_exhaust;

  INSERT INTO parts (name, brand, category, price, hp_gain, weight_delta)
  VALUES ('Variant 3 Coilovers', 'KW', 'SUSPENSION', 2600.00, 0, -3.0)
  RETURNING id INTO part_kw_coilovers;

  INSERT INTO parts (name, brand, category, price, hp_gain, weight_delta)
  VALUES ('GT Series Drilled Rotors', 'Brembo', 'BRAKES', 1200.00, 0, -4.5)
  RETURNING id INTO part_brembo_rotors;

  INSERT INTO parts (name, brand, category, price, hp_gain, weight_delta)
  VALUES ('6-Pot Caliper Kit', 'Brembo', 'BRAKES', 3400.00, 0, 2.0)
  RETURNING id INTO part_brembo_6pot;

  INSERT INTO parts (name, brand, category, price, hp_gain, weight_delta)
  VALUES ('TE37 Saga 18x9.5', 'Volk Racing', 'WHEELS', 3200.00, 0, -6.0)
  RETURNING id INTO part_te37;

  INSERT INTO parts (name, brand, category, price, hp_gain, weight_delta)
  VALUES ('NT03+M 18x9', 'Enkei', 'WHEELS', 1600.00, 0, -4.0)
  RETURNING id INTO part_nt03;

  INSERT INTO parts (name, brand, category, price, hp_gain, weight_delta)
  VALUES ('Race Front Mount Intercooler', 'GReddy', 'INTERCOOLER', 950.00, 10, 3.0)
  RETURNING id INTO part_greddy_ic;

  INSERT INTO parts (name, brand, category, price, hp_gain, weight_delta)
  VALUES ('EcuTek ProECU Tune', 'EcuTek', 'ECU_TUNE', 800.00, 45, 0)
  RETURNING id INTO part_ecutek;

  INSERT INTO parts (name, brand, category, price, hp_gain, weight_delta)
  VALUES ('MHD Stage 2+ Flash', 'MHD', 'ECU_TUNE', 600.00, 60, 0)
  RETURNING id INTO part_mhd;

  INSERT INTO parts (name, brand, category, price, hp_gain, weight_delta)
  VALUES ('Pro Street S Coilovers', 'Bilstein', 'SUSPENSION', 1900.00, 0, -2.0)
  RETURNING id INTO part_bilstein;

  INSERT INTO parts (name, brand, category, price, hp_gain, weight_delta)
  VALUES ('Monobloc GT Brakes', 'Brembo', 'BRAKES', 4800.00, 0, -1.0)
  RETURNING id INTO part_brembo_mono;

  INSERT INTO parts (name, brand, category, price, hp_gain, weight_delta)
  VALUES ('RPF1 18x9.5', 'Enkei', 'WHEELS', 1200.00, 0, -5.0)
  RETURNING id INTO part_rpf1;

  -- ==================== PART COMPATIBILITY ====================
  -- GT35R: Supra, M3
  INSERT INTO part_compatibility (car_id, part_id) VALUES (car_supra, part_gt35r);
  INSERT INTO part_compatibility (car_id, part_id) VALUES (car_m3, part_gt35r);

  -- GTIII-RS: Supra only
  INSERT INTO part_compatibility (car_id, part_id) VALUES (car_supra, part_hks_turbo);

  -- HKS Exhaust: Supra, WRX STI
  INSERT INTO part_compatibility (car_id, part_id) VALUES (car_supra, part_hks_exhaust);
  INSERT INTO part_compatibility (car_id, part_id) VALUES (car_wrx, part_hks_exhaust);

  -- Tomei Exhaust: WRX STI
  INSERT INTO part_compatibility (car_id, part_id) VALUES (car_wrx, part_tomei_exhaust);

  -- KW Coilovers: All cars
  INSERT INTO part_compatibility (car_id, part_id) VALUES (car_supra, part_kw_coilovers);
  INSERT INTO part_compatibility (car_id, part_id) VALUES (car_m3, part_kw_coilovers);
  INSERT INTO part_compatibility (car_id, part_id) VALUES (car_wrx, part_kw_coilovers);

  -- Brembo Drilled Rotors: Supra, M3
  INSERT INTO part_compatibility (car_id, part_id) VALUES (car_supra, part_brembo_rotors);
  INSERT INTO part_compatibility (car_id, part_id) VALUES (car_m3, part_brembo_rotors);

  -- Brembo 6-Pot: M3 only
  INSERT INTO part_compatibility (car_id, part_id) VALUES (car_m3, part_brembo_6pot);

  -- TE37: All cars
  INSERT INTO part_compatibility (car_id, part_id) VALUES (car_supra, part_te37);
  INSERT INTO part_compatibility (car_id, part_id) VALUES (car_m3, part_te37);
  INSERT INTO part_compatibility (car_id, part_id) VALUES (car_wrx, part_te37);

  -- NT03: WRX STI, Supra
  INSERT INTO part_compatibility (car_id, part_id) VALUES (car_wrx, part_nt03);
  INSERT INTO part_compatibility (car_id, part_id) VALUES (car_supra, part_nt03);

  -- GReddy Intercooler: Supra only
  INSERT INTO part_compatibility (car_id, part_id) VALUES (car_supra, part_greddy_ic);

  -- EcuTek: Supra, WRX STI
  INSERT INTO part_compatibility (car_id, part_id) VALUES (car_supra, part_ecutek);
  INSERT INTO part_compatibility (car_id, part_id) VALUES (car_wrx, part_ecutek);

  -- MHD: M3 only
  INSERT INTO part_compatibility (car_id, part_id) VALUES (car_m3, part_mhd);

  -- Bilstein: WRX STI only
  INSERT INTO part_compatibility (car_id, part_id) VALUES (car_wrx, part_bilstein);

  -- Brembo Monobloc: Supra only
  INSERT INTO part_compatibility (car_id, part_id) VALUES (car_supra, part_brembo_mono);

  -- RPF1: All cars
  INSERT INTO part_compatibility (car_id, part_id) VALUES (car_supra, part_rpf1);
  INSERT INTO part_compatibility (car_id, part_id) VALUES (car_m3, part_rpf1);
  INSERT INTO part_compatibility (car_id, part_id) VALUES (car_wrx, part_rpf1);

  -- ==================== EXAMPLE BUILDS ====================
  -- Build 1: Supra Street Build (featured)
  INSERT INTO builds (name, builder_id, car_id, featured)
  VALUES ('Street King Supra', 'seed-user-001', car_supra, true)
  RETURNING id INTO build_supra_street;

  INSERT INTO build_parts (build_id, part_id) VALUES (build_supra_street, part_hks_turbo);
  INSERT INTO build_parts (build_id, part_id) VALUES (build_supra_street, part_hks_exhaust);
  INSERT INTO build_parts (build_id, part_id) VALUES (build_supra_street, part_kw_coilovers);
  INSERT INTO build_parts (build_id, part_id) VALUES (build_supra_street, part_te37);
  INSERT INTO build_parts (build_id, part_id) VALUES (build_supra_street, part_greddy_ic);
  INSERT INTO build_parts (build_id, part_id) VALUES (build_supra_street, part_ecutek);

  -- Build 2: M3 Track Build (featured)
  INSERT INTO builds (name, builder_id, car_id, featured)
  VALUES ('Track Weapon M3', 'seed-user-001', car_m3, true)
  RETURNING id INTO build_m3_track;

  INSERT INTO build_parts (build_id, part_id) VALUES (build_m3_track, part_gt35r);
  INSERT INTO build_parts (build_id, part_id) VALUES (build_m3_track, part_brembo_6pot);
  INSERT INTO build_parts (build_id, part_id) VALUES (build_m3_track, part_kw_coilovers);
  INSERT INTO build_parts (build_id, part_id) VALUES (build_m3_track, part_rpf1);
  INSERT INTO build_parts (build_id, part_id) VALUES (build_m3_track, part_mhd);

  -- Build 3: WRX Rally Build (not featured)
  INSERT INTO builds (name, builder_id, car_id, featured)
  VALUES ('Rally Ready STI', 'seed-user-002', car_wrx, false)
  RETURNING id INTO build_wrx_rally;

  INSERT INTO build_parts (build_id, part_id) VALUES (build_wrx_rally, part_tomei_exhaust);
  INSERT INTO build_parts (build_id, part_id) VALUES (build_wrx_rally, part_bilstein);
  INSERT INTO build_parts (build_id, part_id) VALUES (build_wrx_rally, part_rpf1);
  INSERT INTO build_parts (build_id, part_id) VALUES (build_wrx_rally, part_ecutek);

END $$;
