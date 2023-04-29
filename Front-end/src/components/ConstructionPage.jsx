import React from 'react'
import Header from './Layout/Header'
import SideBar from './Layout/SideBar'
import constractionIllustration from './../assets/construction_illustration.svg'

export default function ConstructionPage() {
  return (
      <>
          <Header page={'Dashboard'} />
          <div className='relative flex' style={{height:'calc(100% - 72px)'}}>
              <SideBar page='Dashboard'/>
              <div className='flex flex-col gap-y-6 items-center justify-center h-full w-full'>
                  <img src={constractionIllustration} width={400} className='max-md:w-60' alt="build website illustration" />
                  <div className='text-center m-0 space-y-3'>
                      <h1 className='text-4xl max-md:text-2xl font-semibold'>Page en cours de construction</h1>
                      <p className='font-light w-full max-w-md max-md:text-sm'>Nous travaillons sur cette page pour améliorer votre expérience utilisateur. Veuillez revenir plus tard pour voir les mises à jour.</p>
                  </div>
              </div>
          </div>
      </>
  )
}
