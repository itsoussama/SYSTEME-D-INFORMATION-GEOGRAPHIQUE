              <div className='fieldset grid gap-y-8'>
          <div className='grid grid-cols-[repeat(auto-fit,_300px)] gap-x-5 gap-y-8'>
            <div className='input-group flex flex-col'>
              <label htmlFor='nbr_enseignants_h' className='mb-1 text-sm'>
                Nomber enseignants homme
              </label>
              <input
                type='number'
                name='nbr_enseignants_h'
                id='nbr_enseignants_h'
                value={incomingData.nbr_enseignants_h}
                className='box-borderpx-3 box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
                onChange={handelChange}
              />
            </div>
            <div className='input-group flex flex-col'>
              <label htmlFor='nbr_enseignants_f' className='mb-1 text-sm'>
                Nomber enseignants femme
              </label>
              <input
                type='number'
                name='nbr_enseignants_f'
                id='nbr_enseignants_f'
                value={incomingData.nbr_enseignants_f}
                className='box-borderpx-3 box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
                onChange={handelChange}
              />
            </div>
          </div>

          <div className='grid grid-cols-[repeat(auto-fit,_300px)] gap-x-5 gap-y-8'>
            <div className='input-group flex flex-col'>
              <label htmlFor='nbr_inscrit_g' className='mb-1 text-sm'>
                Nomber inscrits garçon
              </label>
              <input
                type='number'
                name='nbr_inscrit_g'
                id='nbr_inscrit_g'
                value={incomingData.nbr_inscrit_g}
                className='box-borderpx-3 box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
                onChange={handelChange}
              />
            </div>
            <div className='input-group flex flex-col'>
              <label htmlFor='nbr_inscrit_f' className='mb-1 text-sm'>
                Nomber inscrit fille
              </label>
              <input
                type='number'
                name='nbr_inscrit_f'
                id='nbr_inscrit_f'
                value={incomingData.nbr_inscrit_f}
                className='box-borderpx-3 box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300'
                onChange={handelChange}
              />
            </div>
          </div>

          {/* input group for the transporation */}
          <div className='grid grid-cols-[repeat(auto-fit,_300px)] gap-x-5 gap-y-8'>
            <div className='input-group flex flex-col'>
              <label htmlFor='transport' className='mb-1 text-sm'>
                Exist transport ?
              </label>
              <div className='flex gap-3'>
                <div className='h-10 w-full rounded border-2 border-fieldDrab-200 px-4'>
                  <label
                    htmlFor='transport1'
                    className='ml-2 flex w-full items-center gap-2 py-2 text-sm font-medium text-gray-900'
                  >
                    <input
                      id='transport1'
                      type='radio'
                      checked={transportExists.current.transport}
                      name='transport'
                      className='h-4 w-4 border-fieldDrab-300 bg-fieldDrab-100 accent-fieldDrab-500 focus:ring-[.5px] focus:ring-fieldDrab-500'
                      onChange={handelChange}
                      onClick={() =>
                        (transportExists.current.transport =
                          !transportExists.current.transport)
                      }
                    />
                    Oui
                  </label>
                </div>
                <div className='h-10 w-full rounded border-2 border-fieldDrab-200 px-4'>
                  <label
                    htmlFor='transport2'
                    className='ml-2 flex w-full items-center gap-2 py-2 text-sm font-medium text-gray-900'
                  >
                    <input
                      id='transport2'
                      type='radio'
                      checked={!transportExists.current.transport}
                      name='transport'
                      className='h-4 w-4 border-fieldDrab-300 bg-fieldDrab-100 accent-fieldDrab-500 focus:ring-[.5px] focus:ring-fieldDrab-500'
                      onChange={handelChange}
                      onClick={() =>
                        (transportExists.current.transport =
                          !transportExists.current.transport)
                      }
                    />
                    Non
                  </label>
                </div>
              </div>
            </div>
            <div className='input-group flex flex-col'>
              <label htmlFor='nbr_transport_g' className='mb-1 text-sm'>
                Nomber transport garçon
              </label>
              <input
                type='number'
                min={0}
                name='nbr_transport_g'
                value={
                  incomingData.transport ? incomingData.nbr_transport_g : 0
                }
                id='nbr_transport_g'
                disabled={incomingData.transport ? false : true}
                className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300 disabled:border-fieldDrab-400 disabled:text-gray-500'
                onChange={handelChange}
              />
            </div>
            <div className='input-group flex flex-col'>
              <label htmlFor='nbr_inscrit_f' className='mb-1 text-sm'>
                Nomber transport fille
              </label>
              <input
                type='number'
                min={0}
                name='nbr_transport_f'
                id='nbr_transport_f'
                value={
                  incomingData.transport ? incomingData.nbr_transport_f : 0
                }
                disabled={incomingData.transport ? false : true}
                className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300 disabled:border-fieldDrab-400 disabled:text-gray-500'
                onChange={handelChange}
              />
            </div>
          </div>

          {/* input group for the internat */}
          <div className='grid grid-cols-[repeat(auto-fit,_300px)] gap-x-5 gap-y-8'>
            <div className='input-group flex flex-col'>
              <label htmlFor='internat' className='mb-1 text-sm'>
                Existe internat ?
              </label>
              <div className='flex gap-3'>
                <div className='h-10 w-full rounded border-2 border-fieldDrab-200 px-4'>
                  <label
                    htmlFor='internat1'
                    className='ml-2 flex w-full items-center gap-2 py-2 text-sm font-medium text-gray-900'
                  >
                    <input
                      id='internat1'
                      type='radio'
                      checked={internatExists.current.internat}
                      name='internat'
                      className='h-4 w-4 border-fieldDrab-300 bg-fieldDrab-100 accent-fieldDrab-500 focus:ring-[.5px] focus:ring-fieldDrab-500'
                      onChange={handelChange}
                      onClick={() =>
                        (internatExists.current.internat =
                          !internatExists.current.internat)
                      }
                    />
                    Oui
                  </label>
                </div>
                <div className='h-10 w-full rounded border-2 border-fieldDrab-200 px-4'>
                  <label
                    htmlFor='internat2'
                    className='ml-2 flex w-full items-center gap-2 py-2 text-sm font-medium text-gray-900'
                  >
                    <input
                      id='internat2'
                      type='radio'
                      checked={!internatExists.current.internat}
                      name='internat'
                      className='h-4 w-4 border-fieldDrab-300 bg-fieldDrab-100 accent-fieldDrab-500 focus:ring-[.5px] focus:ring-fieldDrab-500'
                      onChange={handelChange}
                      onClick={() =>
                        (internatExists.current.internat =
                          !internatExists.current.internat)
                      }
                    />
                    Non
                  </label>
                </div>
              </div>
            </div>
            <div className='input-group flex flex-col'>
              <label htmlFor='nbr_internat_g' className='mb-1 text-sm'>
                Nomber internat garçon
              </label>
              <input
                type='number'
                min={0}
                name='nbr_internat_g'
                id='nbr_internat_g'
                value={incomingData.internat ? incomingData.nbr_internat_g : 0}
                disabled={incomingData.internat ? false : true}
                className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300 disabled:border-fieldDrab-400 disabled:text-gray-500'
                onChange={handelChange}
              />
            </div>
            <div className='input-group flex flex-col'>
              <label htmlFor='nbr_internat_f' className='mb-1 text-sm'>
                Nomber internat fille
              </label>
              <input
                type='number'
                min={0}
                name='nbr_internat_f'
                id='nbr_internat_f'
                value={incomingData.internat ? incomingData.nbr_internat_f : 0}
                disabled={incomingData.internat ? false : true}
                className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300 disabled:border-fieldDrab-400 disabled:text-gray-500'
                onChange={handelChange}
              />
            </div>
          </div>

          {/* input group for the hosting */}
          <div className='grid grid-cols-[repeat(auto-fit,_300px)] gap-x-5 gap-y-8'>
            <div className='input-group flex flex-col'>
              <label htmlFor='hebergement' className='mb-1 text-sm'>
                Existe hebergement ?
              </label>
              <div className='flex gap-3'>
                <div className='h-10 w-full rounded border-2 border-fieldDrab-200 px-4'>
                  <label
                    htmlFor='hebergement1'
                    className='ml-2 flex w-full items-center gap-2 py-2 text-sm font-medium text-gray-900'
                  >
                    <input
                      id='hebergement1'
                      type='radio'
                      checked={hebergExists.current.hebergement}
                      name='hebergement'
                      className='h-4 w-4 border-fieldDrab-300 bg-fieldDrab-100 accent-fieldDrab-500 focus:ring-[.5px] focus:ring-fieldDrab-500'
                      onChange={handelChange}
                      onClick={() =>
                        (hebergExists.current.hebergement =
                          !hebergExists.current.hebergement)
                      }
                    />
                    Oui
                  </label>
                </div>
                <div className='h-10 w-full rounded border-2 border-fieldDrab-200 px-4'>
                  <label
                    htmlFor='hebergement2'
                    className='ml-2 flex w-full items-center gap-2 py-2 text-sm font-medium text-gray-900'
                  >
                    <input
                      id='hebergement2'
                      type='radio'
                      checked={!hebergExists.current.hebergement}
                      name='hebergement'
                      className='h-4 w-4 border-fieldDrab-300 bg-fieldDrab-100 accent-fieldDrab-500 focus:ring-[.5px] focus:ring-fieldDrab-500'
                      onChange={handelChange}
                      onClick={() =>
                        (hebergExists.current.hebergement =
                          !hebergExists.current.hebergement)
                      }
                    />
                    Non
                  </label>
                </div>
              </div>
            </div>
            <div className='input-group flex flex-col'>
              <label htmlFor='nbr_hebergement_g' className='mb-1 text-sm'>
                Nomber hebergement garçon
              </label>
              <input
                type='number'
                min={0}
                name='nbr_hebergement_g'
                id='nbr_hebergement_g'
                value={
                  incomingData.hebergement ? incomingData.nbr_hebergement_g : 0
                }
                disabled={incomingData.hebergement ? false : true}
                className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300 disabled:border-fieldDrab-400 disabled:text-gray-500'
                onChange={handelChange}
              />
            </div>
            <div className='input-group flex flex-col'>
              <label htmlFor='nbr_hebergement_f' className='mb-1 text-sm'>
                Nomber hebergement fille
              </label>
              <input
                type='number'
                min={0}
                name='nbr_hebergement_f'
                id='nbr_hebergement_f'
                value={
                  incomingData.hebergement ? incomingData.nbr_hebergement_f : 0
                }
                disabled={incomingData.hebergement ? false : true}
                className='box-border h-10 w-full rounded-md border-[3px] border-fieldDrab-500 px-3 focus:outline-1 focus:outline-fieldDrab-300 disabled:border-fieldDrab-400 disabled:text-gray-500'
                onChange={handelChange}
              />
            </div>
          </div>
        </div>