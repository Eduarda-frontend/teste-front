import { useForm } from "react-hook-form";
import {
  Form,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
  FormField,
} from "@/components/ui/form"; // ajuste o caminho se necessário
import { Input } from "@/components/ui/input"; // supondo que você tenha um Input
import { Textarea } from "@/components/ui/textarea"; // para mensagem
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

type ContactFormValues = {
  nome: string;
  email: string;
  mensagem: string;
};

const Formulario = () => {
    const methods = useForm<ContactFormValues>({
        defaultValues: {
          nome: "",
          email: "",
          mensagem: "",
        },
      });
    
      const onSubmit = (data: ContactFormValues) => {
        console.log("Formulário enviado:", data);
      };

    return(
        <Form {...methods}>
            <form onSubmit={methods.handleSubmit(onSubmit)} className="space-y-4">
                {/* Campo Nome */}
                <FormField
                control={methods.control}
                name="nome"
                render={({ field }) => (
                    <FormItem>
                    <FormControl>
                        <Input {...field} placeholder="Nome" />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />

                {/* Campo Email */}
                <FormField
                control={methods.control}
                name="email"
                rules={{
                    required: "Email é obrigatório",
                    pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Formato de email inválido",
                    },
                }}
                render={({ field }) => (
                    <FormItem>
                    <FormControl>
                        <Input {...field} placeholder="Email" />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />

                {/* Campo Mensagem */}
                <FormField
                control={methods.control}
                name="mensagem"
                rules={{ required: "Mensagem é obrigatória" }}
                render={({ field }) => (
                    <FormItem>
                    <FormControl>
                        <Textarea {...field} placeholder="Escreva sua mensagem aqui..." />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />

                <div>
                    <button className="flex bg-gradient-primary  justify-self-center  font-urbanist py-3 px-10 xl:px-20 rounded-md text-white text-primary hover:bg-white/90 hover:shadow-glow group">
                        Envie a mensagem
                        <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>
            </form>
        </Form>
    )
}

export default Formulario