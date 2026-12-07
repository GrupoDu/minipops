"use client";

import styles from "./page.module.scss";
import PageHeader from "@/components/pageHeader";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import FilterContainer from "@/components/filterContainer";
import { InputDate } from "@/components/inputs/inputDate";
import InputSelect from "@/components/inputs/inputSelect";
import { SalesAnalysis } from "@/types/salesAnalysis.interface";
import { api } from "@/services/api";
import { FetchPayload } from "@/types/fetchPayload.interface";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { setQueryParams } from "@/utils/setQueryParams";
import { CgShoppingCart } from "react-icons/cg";
import { AnalysisCard } from "@/components/analysisCard";
import { BsCurrencyDollar } from "react-icons/bs";
import { OrderAnalysisList } from "@/components/orderAnalysisList";
import BackButton from "@/components/backButton";

export default function SalesAnalysisPage() {
  const params = useSearchParams();
  const targetProduct = params.get("productName") ?? "";
  const [sinceStart, setSinceStart] = useState("");
  const [sinceEnd, setSinceEnd] = useState("");
  const [product, setProduct] = useState("");
  const [analysis, setAnalysis] = useState<SalesAnalysis | undefined>(
    undefined,
  );
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const fetch = async () => {
      if (params.entries().toArray().length < 3) return;

      try {
        const data = await getProductAnalysis(params.toString());
        setAnalysis(data);
      } catch (e) {
        toast.error((e as Error).message);
      }
    };

    fetch();
  }, [params]);

  return (
    <div className={"pageContainer"}>
      <PageHeader
        title={"Análises"}
        description={"Analise de dados para visão geral"}
      />
      <div className={"mainContent"}>
        <div className={styles.backButtonWrapper}>
          <BackButton />
        </div>
        <FilterContainer
          clearFiltersFunc={() => {
            router.push("analises/vendas");
            setProduct("");
            setSinceStart("");
            setSinceEnd("");
            setAnalysis(undefined);
          }}
          isFiltersAvailable={true}
        >
          <InputDate
            label={"Data de início"}
            value={sinceStart}
            onChange={(e) => {
              setSinceStart(e.target.value);
              const paramsSetter = setQueryParams({
                searchParams: params,
                key: "sinceStart",
                value: new Date(e.target.value).toUTCString(),
              });
              router.push(`${pathname}?${paramsSetter}`);
            }}
          />
          <InputDate
            label={"Data de termino"}
            value={sinceEnd}
            onChange={(e) => {
              setSinceEnd(e.target.value);
              const paramsSetter = setQueryParams({
                searchParams: params,
                key: "sinceEnd",
                value: new Date(e.target.value).toUTCString(),
              });
              router.push(`${pathname}?${paramsSetter}`);
            }}
          />
          <InputSelect
            label={"Produto"}
            options={[
              {
                value: "Carro de Mão Chapa 20",
                label: "Carro de Mão Chapa 20",
              },
            ]}
            value={product}
            onChange={(e) => {
              setProduct(e.target.value);
              const paramsSetter = setQueryParams({
                searchParams: params,
                key: "productName",
                value: e.target.value,
              });
              router.push(`${pathname}?${paramsSetter}`);
            }}
          />
        </FilterContainer>
        <DisplayCardAnalysis analysis={analysis} />
        <OrderAnalysisList
          orders={analysis?.orders ?? []}
          targetProductName={targetProduct}
        />
      </div>
    </div>
  );
}

function DisplayCardAnalysis({
  analysis,
}: {
  analysis: SalesAnalysis | undefined;
}) {
  const params = useSearchParams();

  if (!analysis || analysis.orders.length < 1) return <EmptyAnalysis />;

  return (
    <div className={styles.cardsSection}>
      <AnalysisCard
        Icon={CgShoppingCart}
        label={"Total de Vendas"}
        value={`${analysis.productQuantity} Unidades`}
      />
      <AnalysisCard
        Icon={BsCurrencyDollar}
        label={"Valor Total"}
        value={analysis.totalSales.toLocaleString("pt-BR", {
          style: "currency",
          currency: "BRL",
        })}
      />
      <AnalysisCard
        Icon={CgShoppingCart}
        label={"Total de pedidos"}
        value={`${analysis.orders.length} Pedidos`}
      />
    </div>
  );
}

function EmptyAnalysis() {
  return (
    <div className={styles.emptyContainer}>
      <h4>Defina os valores nos filtros para visualizar a análise</h4>
      <span>Análise vazia...</span>
    </div>
  );
}

async function getProductAnalysis(params: string): Promise<SalesAnalysis> {
  const res = await api.get(`salesAnalysis/product?${params}`, {
    withCredentials: true,
  });
  const data: FetchPayload<SalesAnalysis> = await res.data;

  return data.data;
}
