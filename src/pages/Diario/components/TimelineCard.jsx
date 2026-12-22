import { Calendar, User, BookOpen, Brain, MessageSquare, ImageIcon, CheckCircle, Star, Pencil, FileText } from "lucide-react";
import dayjs from "dayjs";
import { Button } from "../../../components/Button";

export function TimelineCard({ item, canManage, isResponsavel, onEdit, onCiente }) {
    // 🆕 Detecta se este é um registro do formato novo ou do histórico antigo
    const isNovoFormato = !!item.parecer_atendimento;

    // Verifica se existem dados reais nos campos antigos para evitar renderizar blocos vazios
    const temDadosPedagogicosAntigos = item.avaliacao_pedagogica && Object.keys(item.avaliacao_pedagogica).length > 0;
    const temDadosPsicoAntigos = item.avaliacao_psico && Object.keys(item.avaliacao_psico).length > 0;

    return (
        <div className="flex gap-4">
            {/* Linha do tempo */}
            <div className="hidden sm:flex flex-col items-center">
                <span className="w-3.5 h-3.5 rounded-full bg-blue-500 mt-7 shrink-0" />
                <span className="flex-1 w-0.5 bg-slate-200" />
            </div>

            <div className={`flex-1 min-w-0 mb-5 bg-white rounded-2xl border overflow-hidden shadow-[0_1px_2px_rgba(58,40,20,.06),0_8px_24px_rgba(58,40,20,.05)] ${item.lido_pelos_pais ? 'border-slate-200' : 'border-blue-200 ring-2 ring-blue-50'}`}>

            {/* Cabeçalho do card */}
            <div className="px-6 pt-5 flex flex-wrap items-center justify-between gap-3">
                <b className="text-[17px] text-brown">{item.bimestre}</b>
                <div className="flex items-center gap-2">
                    {item.lido_pelos_pais ? (
                        <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[13px] font-bold bg-[#E3F4EA] text-[#1F7A52]">
                            <CheckCircle size={13} /> Ciente
                        </span>
                    ) : (
                        <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[13px] font-bold bg-[#FDF1DC] text-[#8A5300]">
                            <Star size={12} fill="currentColor" /> Novo
                        </span>
                    )}
                    {canManage && (
                        <button onClick={onEdit} aria-label="Editar parecer" className="h-10 w-10 flex items-center justify-center text-slate-500 hover:bg-slate-100 rounded-lg transition">
                            <Pencil size={16} />
                        </button>
                    )}
                </div>
            </div>
            <p className="px-6 mt-1 text-[13px] text-slate-500">
                Registrado em {dayjs(item.created_at || item.criado_em).format("DD/MM")} por {item.autor?.nome || "Professor"}
            </p>

            {/* Corpo do Conteúdo */}
            <div className="px-6 pt-4 pb-6">

                {/* 🆕 LAYOUT NOVO: Exibição do Parecer Unificado Detalhado */}
                {isNovoFormato ? (
                    <p className="mb-5 text-[15px] leading-6 text-slate-800 whitespace-pre-wrap">
                        {item.parecer_atendimento}
                    </p>
                ) : (
                    /* 📜 LAYOUT ANTIGO: Fallback seguro para o histórico retroativo */
                    <>
                        {/* Seção Pedagógica Antiga */}
                        {temDadosPedagogicosAntigos && (
                            <div className="mb-6">
                                <h3 className="text-xs font-bold text-indigo-500 uppercase tracking-wider flex items-center gap-2 mb-3">
                                    <BookOpen size={14} /> Desempenho Pedagógico (Histórico)
                                </h3>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                    {Object.entries(item.avaliacao_pedagogica).map(([key, value]) => (
                                        <div key={key} className="bg-slate-50 p-3 rounded-lg border border-slate-100 text-center">
                                            <span className="block text-xs text-slate-400 uppercase font-bold mb-1">{key.replace(/_/g, ' ')}</span>
                                            <span className={`text-sm font-semibold ${value === 'Precisa de atenção' ? 'text-red-500' : 'text-slate-700'}`}>
                                                {value}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Seção Psicopedagógica Antiga */}
                        {temDadosPsicoAntigos && (
                            <div className="mb-6">
                                <h3 className="text-xs font-bold text-pink-500 uppercase tracking-wider flex items-center gap-2 mb-3">
                                    <Brain size={14} /> Parecer Psicopedagógico (Histórico)
                                </h3>
                                <div className="grid md:grid-cols-2 gap-4">
                                    {Object.entries(item.avaliacao_psico).map(([key, value]) => value && (
                                        <div key={key} className="bg-pink-50/30 p-3 rounded-lg border border-pink-100">
                                            <span className="block text-xs text-pink-400 uppercase font-bold mb-1">{key.replace(/_/g, ' ')}</span>
                                            <p className="text-sm text-slate-600 leading-relaxed">{value}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </>
                )}

                {/* Bloco de Observações e Fotos (Comum a ambos os formatos) */}
                <div className="grid md:grid-cols-3 gap-6">
                    <div className={item.fotos?.length > 0 ? 'md:col-span-2' : 'md:col-span-3'}>
                        <div className="text-sm text-slate-500 bg-slate-50 rounded-[10px] px-3.5 py-2.5 leading-relaxed">
                            <b className="text-brown">Recado à família:</b> {item.observacao || "Sem recados neste período."}
                        </div>
                    </div>

                    {item.fotos?.length > 0 && (
                        <div className="md:col-span-1">
                            <h4 className="text-xs font-bold text-slate-400 uppercase mb-2 flex items-center gap-2">
                                <ImageIcon size={14} /> Galeria de Atividades ({item.fotos.length})
                            </h4>
                            <div className="grid grid-cols-3 gap-2">
                                {item.fotos.map((foto, idx) => (
                                    <a
                                        key={idx}
                                        href={foto}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="aspect-square bg-slate-100 rounded-lg border border-slate-200 overflow-hidden hover:opacity-80 transition block"
                                    >
                                        <img src={foto} className="w-full h-full object-cover" alt="Registro da Atividade" />
                                    </a>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Botão de Confirmação de Leitura para os Pais */}
            {!item.lido_pelos_pais && isResponsavel && (
                <div className="bg-indigo-50 px-6 py-3 border-t border-indigo-100 text-center">
                    <Button onClick={onCiente} className="bg-indigo-600 hover:bg-indigo-700 text-white w-full md:w-auto">
                        <CheckCircle size={16} className="mr-2" /> Confirmar Leitura
                    </Button>
                </div>
            )}
            </div>
        </div>
    );
}
