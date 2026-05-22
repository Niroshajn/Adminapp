import {
  useEffect,
  useState,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import apiClient from "./components/lib/api";

import {
  Card,
  CardContent,
} from "./components/ui/card";

import { Button } from "./components/ui/button";

import {
  Check,
  Zap,
} from "lucide-react";

export default function Plans() {

  const [plans, setPlans] =
    useState<any[]>([]);

  const [loading, setLoading] =
    useState(true);

  const navigate =
    useNavigate();

  useEffect(() => {

    fetchPlans();

  }, []);

  useEffect(() => {
  const tenantId =
    localStorage.getItem(
      "tenantId"
    );

  console.log(
    "PLANS PAGE TENANT:",
    tenantId
  );
}, []);
  // FETCH PLANS
  const fetchPlans = async () => {
    try {
      const response =
        await apiClient.get(
          "/subscription-plans/public"
        );
      console.log(
        "Plans:",
        response.data
      );
      setPlans(response.data);
    } catch (error) {
      console.log(error);
      alert(
        "Failed to fetch plans"
      );
    } finally {
      setLoading(false);
    }
  };

const handleSubscribe = async (
  plan: any
) => {
  try {
    const token =
      localStorage.getItem("token");
    const tenantId =
      localStorage.getItem("tenantId");
    console.log("TOKEN:", token);
    console.log(
      "TENANT ID:",
      tenantId
    );
    if (!tenantId) {
      alert("Tenant ID not found");
      return;
    }

  const response =
  await apiClient.post(
    `/platform/tenants/${tenantId}/billing/checkout`,
    {
      planId: plan.id,
      successUrl:
        "http://localhost:5173/dashboard",

      cancelUrl:
        "http://localhost:5173/planspage",
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

    console.log(
      "Checkout Response:",
      response.data
    );

    if (
      response.data.checkoutUrl
    ) {
      window.location.href =
        response.data.checkoutUrl;
    }
  } catch (error: any) {
    console.log(
      error.response?.data
    );

    alert(
      error.response?.data
        ?.message ||
        "Checkout failed"
    );
  }
};

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center text-2xl font-semibold bg-white">
        Loading Plans...
      </div>
    );
  }

  return (

    <div className="bg-white p-6 rounded-md shadow-lg">
      {/* TOPBAR */}
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-black mb-3">
          Subscription Plans
        </h1>
        <p className="text-gray-500 text-lg">
          Choose the best plan for your business
        </p>
      </div>

      {/* PLANS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {plans.map((plan) => {

          const isBusiness =
            plan.name ===
            "business-plan";

          return (

            <Card
              key={plan.id}
              className={`
                rounded-3xl
                border-0
                shadow-xl
                overflow-hidden
                transition-all
                hover:scale-[1.02]
                ${
                  isBusiness
                    ? "bg-blue-600 text-white"
                    : "bg-white border border-gray-200"
                }
              `}
            >

              <CardContent className="p-8">

                {/* HEADER */}
                <div className="flex items-center justify-between mb-8">

                  <div>

                    <h1
                      className={`
                        text-3xl
                        font-bold
                        capitalize
                        ${
                          isBusiness
                            ? "text-white"
                            : "text-black"
                        }
                      `}
                    >

                      {plan.name.replaceAll(
                        "-",
                        " "
                      )}

                    </h1>

                    <p
                      className={`
                        mt-2
                        ${
                          isBusiness
                            ? "text-blue-100"
                            : "text-gray-500"
                        }
                      `}
                    >

                      {plan.description}

                    </p>

                  </div>

                  <div
                    className={`
                      w-14
                      h-14
                      rounded-2xl
                      flex
                      items-center
                      justify-center
                      ${
                        isBusiness
                          ? "bg-white/20"
                          : "bg-blue-100"
                      }
                    `}
                  >

                    <Zap
                      className={`
                        w-7
                        h-7
                        ${
                          isBusiness
                            ? "text-white"
                            : "text-blue-600"
                        }
                      `}
                    />

                  </div>

                </div>

                {/* PRICE */}
                <div className="mb-8">

                  <h1
                    className={`
                      text-5xl
                      font-bold
                      ${
                        isBusiness
                          ? "text-white"
                          : "text-black"
                      }
                    `}
                  >

                    ₹
                    {plan.pricing.price}

                  </h1>

                  <p
                    className={`
                      mt-2
                      text-lg
                      ${
                        isBusiness
                          ? "text-blue-100"
                          : "text-gray-500"
                      }
                    `}
                  >

                    Per{" "}
                    {
                      plan.pricing
                        .intervalUnit
                    }

                  </p>

                </div>

                {/* FEATURES */}
                <div className="space-y-4 mb-10">

                  <div className="flex items-center gap-3">

                    <Check
                      className={`
                        w-5
                        h-5
                        ${
                          isBusiness
                            ? "text-white"
                            : "text-blue-600"
                        }
                      `}
                    />

                    <p
                      className={`
                        text-lg
                        ${
                          isBusiness
                            ? "text-white"
                            : "text-black"
                        }
                      `}
                    >

                      {
                        plan.config.frames
                      }{" "}
                      Frames

                    </p>

                  </div>

                  <div className="flex items-center gap-3">

                    <Check
                      className={`
                        w-5
                        h-5
                        ${
                          isBusiness
                            ? "text-white"
                            : "text-blue-600"
                        }
                      `}
                    />

                    <p
                      className={`
                        text-lg
                        ${
                          isBusiness
                            ? "text-white"
                            : "text-black"
                        }
                      `}
                    >

                      Refresh Every{" "}
                      {
                        plan.config
                          .minimum_referesh_seconds
                      }{" "}
                      sec

                    </p>

                  </div>

                  <div className="flex items-center gap-3">

                    <Check
                      className={`
                        w-5
                        h-5
                        ${
                          isBusiness
                            ? "text-white"
                            : "text-blue-600"
                        }
                      `}
                    />

                    <p
                      className={`
                        text-lg
                        ${
                          isBusiness
                            ? "text-white"
                            : "text-black"
                        }
                      `}
                    >

                      Billing:{" "}
                      {
                        plan.billing
                          .billingMode
                      }

                    </p>

                  </div>

                </div>

                {/* BUTTON */}
                <Button
                  onClick={() =>
                    handleSubscribe(
                      plan
                    )
                  }
                  className={`
                    w-full
                    py-6
                    rounded-2xl
                    text-lg
                    font-semibold
                    ${
                      isBusiness
                        ? "bg-white text-blue-600 hover:bg-blue-50"
                        : "bg-blue-600 text-white hover:bg-blue-700"
                    }
                  `}
                >

                  {plan.name ===
                  "free-plan"
                    ? "Get Started"
                    : "Subscribe Now"}

                </Button>

              </CardContent>

            </Card>
          );
        })}

      </div>

    </div>
  );
}