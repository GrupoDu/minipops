"use client";

import styles from "./page.module.scss";
import PageHeader from "@/components/pageHeader";
import { AnalysisOption } from "@/components/analysisOption";
import { SalesAnalysis } from "@/types/salesAnalysis.interface";
import { api } from "@/services/api";
import { BsCart } from "react-icons/bs";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

function AnalysisPage() {
  const [analysis, setAnalysis] = useState<SalesAnalysis>();

  useEffect(() => {
    async function fetch() {
      try {
        const analysisFetch = await getAnalysis();
        setAnalysis(analysisFetch);
      } catch (e) {
        toast.error((e as Error).message);
      }
    }

    fetch();
  }, []);

  return (
    <div className={"pageContainer"}>
      <PageHeader
        title={"Analises"}
        description={"Analise de dados para visão geral"}
      />
      <div className={"mainContent"}>
        <div className={styles.analysisOptions}>
          <AnalysisOption
            value={`${analysis?.orders.length.toString() ?? "0"} Pedidos`}
            IconAction={BsCart}
            label={"Vendas do mês"}
            href={"analises/vendas"}
          />
          <AnalysisOption
            value={formatToBrl(analysis?.totalSales)}
            IconAction={BsCart}
            label={"Receita Total"}
            href={"analises/vendas"}
          />
        </div>
      </div>
    </div>
  );
}

async function getAnalysis() {
  const res = await api.get(`salesAnalysis/monthly`, {
    withCredentials: true,
  });
  const data: SalesAnalysis = res.data.data;

  return data;
}

export default AnalysisPage;

function formatToBrl(price?: number | null) {
  if (!price) return "R$ 0,00";

  return price.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}
