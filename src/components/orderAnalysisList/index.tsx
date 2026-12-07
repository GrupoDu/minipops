import styles from "./styles.module.scss";
import { Order, OrderForAnalysis } from "@/types/order.interface";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

export const OrderAnalysisList = ({
  targetProductName,
  orders,
}: {
  targetProductName: string;
  orders: OrderForAnalysis[];
}) => {
  const heads = ["Pedido", "Cliente", "Total", "Qnt. Produtos", "Ações"];

  if (orders.length < 1) return;

  return (
    <div className={styles.orderAnalysisListContainer}>
      <h5 className={styles.title}>Lista de pedidos {targetProductName}</h5>
      <div className={styles.tableWrapper}>
        <table>
          <thead>
            <tr>
              {heads.map((head) => (
                <th>{head.toUpperCase()}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr>
                <ListItem order={order} />
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

function ListItem({ order }: { order: OrderForAnalysis }) {
  const searchParams = useSearchParams();
  const productName = searchParams.get("productName");
  const targetProduct = order.orderItems.find(
    (item) => item.product.name === productName,
  );

  return (
    <>
      <td>
        <div className={styles.idDate}>
          <h4>{order.customId}</h4>
          <span>{new Date(order.issuedAt).toLocaleDateString()}</span>
        </div>
      </td>
      <td>
        <span>{order.client.name}</span>
      </td>
      <td>
        <span>
          {order.totalPrice.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL",
          })}
        </span>
      </td>
      <td>
        <span>{targetProduct?.quantity ?? 0} und.</span>
      </td>
      <td>
        <Link href={`/pedidos/${order.id}`}>Ver mais</Link>
      </td>
    </>
  );
}
