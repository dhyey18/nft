--
-- PostgreSQL database dump
--

-- Dumped from database version 12.9 (Debian 12.9-1.pgdg110+1)
-- Dumped by pg_dump version 12.9 (Debian 12.9-1.pgdg110+1)

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: thekiss; Type: DATABASE; Schema: -; Owner: thekiss_da
--

CREATE DATABASE thekiss WITH TEMPLATE = template0 ENCODING = 'UTF8' LC_COLLATE = 'en_US.utf8' LC_CTYPE = 'en_US.utf8';


ALTER DATABASE thekiss OWNER TO thekiss_da;

\connect thekiss

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: asset_drop_candidates; Type: TABLE; Schema: public; Owner: thekiss_da
--

CREATE TABLE public.asset_drop_candidates (
    asset_drop_id bigint NOT NULL,
    wallet_address text NOT NULL,
    chain text,
    desired_nr_drops bigint,
    selected boolean,
    insert_ts bigint,
    last_update_ts bigint
);


ALTER TABLE public.asset_drop_candidates OWNER TO thekiss_da;

--
-- Name: asset_drop_candidates_asset_drop_id_seq; Type: SEQUENCE; Schema: public; Owner: thekiss_da
--

CREATE SEQUENCE public.asset_drop_candidates_asset_drop_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.asset_drop_candidates_asset_drop_id_seq OWNER TO thekiss_da;

--
-- Name: asset_drop_candidates_asset_drop_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: thekiss_da
--

ALTER SEQUENCE public.asset_drop_candidates_asset_drop_id_seq OWNED BY public.asset_drop_candidates.asset_drop_id;


--
-- Name: asset_drop_dedications; Type: TABLE; Schema: public; Owner: thekiss_da
--

CREATE TABLE public.asset_drop_dedications (
    asset_drop_id bigint NOT NULL,
    token_id bigint NOT NULL,
    from_who text,
    to_whom text,
    message text,
    email text,
    reference text,
    insert_ts bigint,
    last_update_ts bigint,
    is_public boolean DEFAULT false
);


ALTER TABLE public.asset_drop_dedications OWNER TO thekiss_da;

--
-- Name: asset_drop_dedications_asset_drop_id_seq; Type: SEQUENCE; Schema: public; Owner: thekiss_da
--

CREATE SEQUENCE public.asset_drop_dedications_asset_drop_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.asset_drop_dedications_asset_drop_id_seq OWNER TO thekiss_da;

--
-- Name: asset_drop_dedications_asset_drop_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: thekiss_da
--

ALTER SEQUENCE public.asset_drop_dedications_asset_drop_id_seq OWNED BY public.asset_drop_dedications.asset_drop_id;


--
-- Name: asset_drop_dedications_token_id_seq; Type: SEQUENCE; Schema: public; Owner: thekiss_da
--

CREATE SEQUENCE public.asset_drop_dedications_token_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.asset_drop_dedications_token_id_seq OWNER TO thekiss_da;

--
-- Name: asset_drop_dedications_token_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: thekiss_da
--

ALTER SEQUENCE public.asset_drop_dedications_token_id_seq OWNED BY public.asset_drop_dedications.token_id;


--
-- Name: asset_drop_payments; Type: TABLE; Schema: public; Owner: thekiss_da
--

CREATE TABLE public.asset_drop_payments (
    order_id text NOT NULL,
    asset_drop_id bigint,
    wallet_address text,
    chain text,
    type text,
    quote text,
    crypto_tx_hash text,
    fiat_payment_id text,
    fiat_reference text,
    fiat_payment_details text,
    fiat_status bigint,
    fiat_status_message text,
    payment_ts bigint,
    insert_ts bigint,
    last_update_ts bigint
);


ALTER TABLE public.asset_drop_payments OWNER TO thekiss_da;

--
-- Name: asset_drops; Type: TABLE; Schema: public; Owner: thekiss_da
--

CREATE TABLE public.asset_drops (
    id bigint NOT NULL,
    collection_id bigint,
    stage bigint,
    nr_assets_to_drop bigint,
    start_ts bigint,
    insert_ts bigint,
    last_update_ts bigint
);


ALTER TABLE public.asset_drops OWNER TO thekiss_da;

--
-- Name: asset_drops_id_seq; Type: SEQUENCE; Schema: public; Owner: thekiss_da
--

CREATE SEQUENCE public.asset_drops_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.asset_drops_id_seq OWNER TO thekiss_da;

--
-- Name: asset_drops_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: thekiss_da
--

ALTER SEQUENCE public.asset_drops_id_seq OWNED BY public.asset_drops.id;

--
-- Name: collections; Type: TABLE; Schema: public; Owner: thekiss_da
--

CREATE TABLE public.collections (
    id bigint NOT NULL,
    title text,
    description text,
    keywords text,
    chain text,
    network text,
    contract text,
    insert_ts bigint,
    last_update_ts bigint
);


ALTER TABLE public.collections OWNER TO thekiss_da;

--
-- Name: collections_id_seq; Type: SEQUENCE; Schema: public; Owner: thekiss_da
--

CREATE SEQUENCE public.collections_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE public.collections_id_seq OWNER TO thekiss_da;

--
-- Name: collections_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: thekiss_da
--

ALTER SEQUENCE public.collections_id_seq OWNED BY public.collections.id;

--
-- Name: asset_drop_candidates asset_drop_id; Type: DEFAULT; Schema: public; Owner: thekiss_da
--

ALTER TABLE ONLY public.asset_drop_candidates ALTER COLUMN asset_drop_id SET DEFAULT nextval('public.asset_drop_candidates_asset_drop_id_seq'::regclass);


--
-- Name: asset_drop_dedications asset_drop_id; Type: DEFAULT; Schema: public; Owner: thekiss_da
--

ALTER TABLE ONLY public.asset_drop_dedications ALTER COLUMN asset_drop_id SET DEFAULT nextval('public.asset_drop_dedications_asset_drop_id_seq'::regclass);


--
-- Name: asset_drop_dedications token_id; Type: DEFAULT; Schema: public; Owner: thekiss_da
--

ALTER TABLE ONLY public.asset_drop_dedications ALTER COLUMN token_id SET DEFAULT nextval('public.asset_drop_dedications_token_id_seq'::regclass);


--
-- Name: asset_drops id; Type: DEFAULT; Schema: public; Owner: thekiss_da
--

ALTER TABLE ONLY public.asset_drops ALTER COLUMN id SET DEFAULT nextval('public.asset_drops_id_seq'::regclass);


--
-- Name: collections id; Type: DEFAULT; Schema: public; Owner: thekiss_da
--

ALTER TABLE ONLY public.collections ALTER COLUMN id SET DEFAULT nextval('public.collections_id_seq'::regclass);


--
-- Name: asset_drop_candidates asset_drop_candidates_pkey; Type: CONSTRAINT; Schema: public; Owner: thekiss_da
--

ALTER TABLE ONLY public.asset_drop_candidates
    ADD CONSTRAINT asset_drop_candidates_pkey PRIMARY KEY (asset_drop_id, wallet_address);


--
-- Name: asset_drop_dedications asset_drop_dedications_pkey; Type: CONSTRAINT; Schema: public; Owner: thekiss_da
--

ALTER TABLE ONLY public.asset_drop_dedications
    ADD CONSTRAINT asset_drop_dedications_pkey PRIMARY KEY (asset_drop_id, token_id);


--
-- Name: asset_drop_dedications asset_drop_dedications_reference_key; Type: CONSTRAINT; Schema: public; Owner: thekiss_da
--

ALTER TABLE ONLY public.asset_drop_dedications
    ADD CONSTRAINT asset_drop_dedications_reference_key UNIQUE (reference);


--
-- Name: asset_drop_payments asset_drop_payments_pkey; Type: CONSTRAINT; Schema: public; Owner: thekiss_da
--

ALTER TABLE ONLY public.asset_drop_payments
    ADD CONSTRAINT asset_drop_payments_pkey PRIMARY KEY (order_id);


--
-- Name: asset_drops asset_drops_pkey; Type: CONSTRAINT; Schema: public; Owner: thekiss_da
--

ALTER TABLE ONLY public.asset_drops
    ADD CONSTRAINT asset_drops_pkey PRIMARY KEY (id);


--
-- Name: collections collections_pkey; Type: CONSTRAINT; Schema: public; Owner: thekiss_da
--

ALTER TABLE ONLY public.collections
    ADD CONSTRAINT collections_pkey PRIMARY KEY (id);


--
-- Name: asset_drop_candidates asset_drop_candidates_asset_drop_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: thekiss_da
--

ALTER TABLE ONLY public.asset_drop_candidates
    ADD CONSTRAINT asset_drop_candidates_asset_drop_id_fkey FOREIGN KEY (asset_drop_id) REFERENCES public.asset_drops(id);


--
-- Name: asset_drop_dedications asset_drop_dedications_asset_drop_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: thekiss_da
--

ALTER TABLE ONLY public.asset_drop_dedications
    ADD CONSTRAINT asset_drop_dedications_asset_drop_id_fkey FOREIGN KEY (asset_drop_id) REFERENCES public.asset_drops(id);


--
-- Name: asset_drop_payments asset_drop_payments_asset_drop_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: thekiss_da
--

ALTER TABLE ONLY public.asset_drop_payments
    ADD CONSTRAINT asset_drop_payments_asset_drop_id_fkey FOREIGN KEY (asset_drop_id) REFERENCES public.asset_drops(id);


--
-- Name: asset_drops asset_drops_collection_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: thekiss_da
--

ALTER TABLE ONLY public.asset_drops
    ADD CONSTRAINT asset_drops_collection_id_fkey FOREIGN KEY (collection_id) REFERENCES public.collections(id);

--
-- PostgreSQL database dump complete
--

